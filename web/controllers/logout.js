/**
 * @typedef {import("express").Request} Express.Request
 * @typedef {import("express").Response} Express.Response
 */

const RouterBase = require("hot-router").RouterBase;

// MARK: class Logout
/**
 * A controller for logging out.
 */
class Logout extends RouterBase {
    // MARK: static get route
    /**
     * Retrieves the route parameters for the controller.
     * @returns {RouterBase.Route} The route parameters.
     */
    static get route() {
        const route = {...super.route};

        route.path = "/logout";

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
        const {user} = req;

        if (user) {
            await user.logout();
        }

        req.user = void 0;
        res.redirect("/");
    }
}

module.exports = Logout;
