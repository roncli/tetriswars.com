/**
 * @typedef {import("express").Request} Express.Request
 * @typedef {import("express").Response} Express.Response
 */

const Common = require("../includes/common"),
    Discord = require("../../src/discord"),
    ForbiddenView = require("../../public/views/403"),
    RouterBase = require("hot-router").RouterBase,
    StreamersView = require("../../public/views/streamers"),
    StreamersTwitchView = require("../../public/views/streamers/twitch");

// MARK: class Streamers
/**
 * A class that represents the streamers controller.
 */
class Streamers extends RouterBase {
    // MARK: static get route
    /**
     * Retrieves the route parameters for the controller.
     * @returns {RouterBase.Route} The route parameters.
     */
    static get route() {
        const route = {...super.route};

        route.path = "/streamers";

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
        if (!req.user) {
            res.redirect("/login");
            return;
        }

        if (!Discord.isCTWRestreamer(req.user.getGuildMember())) {
            res.status(403).send(await Common.page(req, void 0, "", ForbiddenView.get({message: "Currently, only CTW restreamers may log in."})));
        }

        if (!req.user.twitch) {
            res.send(await Common.page(req, {css: ["/css/streamers/twitch.css"]}, "", StreamersTwitchView.get({user: req.user}), "Twitch Handle - Streamers"));
        }

        res.send(await Common.page(req, {css: ["/css/streamers/index.css"]}, "", StreamersView.get({user: req.user}), "Streamers"));
    }
}

module.exports = Streamers;
