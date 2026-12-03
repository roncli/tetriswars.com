/**
 * @typedef {import("express").Request} Express.Request
 * @typedef {import("express").Response} Express.Response
 */

const BadGatewayView = require("../../public/views/502"),
    BadRequestView = require("../../public/views/400"),
    Common = require("../includes/common"),
    Discord = require("../../src/discord"),
    DiscordUser = require("../../src/discord/user"),
    ForbiddenView = require("../../public/views/403"),
    HotRouter = require("hot-router"),
    Logger = require("@roncli/node-application-insights-logger"),
    Session = require("../../src/models/session"),
    UnauthorizedView = require("../../public/views/401"),
    User = require("../../src/models/user");

// MARK: class OAuthDiscord
/**
 * A class that represents the Discord Oauth landing page.
 */
class OAuthDiscord extends HotRouter.RouterBase {
    // MARK: static get route
    /**
     * Retrieves the route parameters for the class.
     * @returns {HotRouter.RouterBase.Route} The route parameters.
     */
    static get route() {
        const route = {...super.route};

        route.path = "/oauth/discord";

        return route;
    }

    // MARK: static async get
    /**
     * Processes the request.
     * @param {Express.Request} req The request.
     * @param {Express.Response} res The response.
     * @returns {Promise<void>}
     */
    static async get(req, res) {
        const code = req.query.code ? req.query.code.toString() : void 0,
            state = req.query.state ? req.query.state.toString() : void 0;

        if (!code || !state) {
            res.status(400).send(await Common.page(req, void 0, "", BadRequestView.get({message: "You can only access this page by logging in with Discord."})));
            return;
        }

        const token = await DiscordUser.getToken(state, code);

        if (!token) {
            res.status(401).send(await Common.page(req, void 0, "", UnauthorizedView.get({message: "You were not logged in by Discord."})));
            return;
        }

        let discordUser, connections;
        try {
            [discordUser, connections] = await Promise.all([
                DiscordUser.getUser(token.access_token),
                DiscordUser.getUserConnections(token.access_token)
            ]);
        } catch (err) {
            Logger.error("An error occurred while communicating with Discord during OAuth.", {err});
            res.status(502).send(await Common.page(req, void 0, "", BadGatewayView.get({message: "An error occurred while communicating with Discord."})));
            return;
        }

        if (!discordUser) {
            res.status(401).send(await Common.page(req, void 0, "", UnauthorizedView.get({message: "You were not logged in by Discord."})));
            return;
        }

        const guildMember = Discord.findGuildMemberById(discordUser.id);

        if (!guildMember) {
            res.status(403).send(await Common.page(req, void 0, "", ForbiddenView.get({message: "You are not currently a member of the CTW Discord."})));
            return;
        }

        if (!Discord.isCTWRestreamer(guildMember)) {
            res.status(403).send(await Common.page(req, void 0, "", ForbiddenView.get({message: "Currently, only CTW restreamers may log in."})));
            return;
        }

        // Get or create user.
        let user = await User.getByDiscordId(discordUser.id);
        if (!user) {
            user = new User();
            user.discordId = discordUser.id;
            user.nickname = guildMember.nickname || discordUser.username;
            const name = connections?.find((c) => c.type === "twitch")?.name;
            if (name) {
                user.twitch = name;
            }
            await user.save();
        }

        // Create session that expires in thirty days.
        const session = new Session();
        session.ip = req.ip;
        session.expires = new Date(Date.now() + 2.592e9);
        session.userId = user._id;
        await session.save();

        // Save cookie.
        res.cookie("wars", session._id, {httpOnly: true});

        // Redirect to streamers page.
        res.redirect(302, "/streamers");
    }
}

module.exports = OAuthDiscord;
