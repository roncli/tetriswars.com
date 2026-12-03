/**
 * @typedef {import("express").Request} Express.Request
 * @typedef {import("express").Response} Express.Response
 */

const Common = require("../../includes/common"),
    StreamCountdownView = require("../../../public/views/stream/countdown"),
    RouterBase = require("hot-router").RouterBase;

// MARK: class Countdown
/**
 * A controller for the stream countdown widget.
 */
class Countdown extends RouterBase {
    // MARK: static get route
    /**
     * Retrieves the route parameters for the controller.
     * @returns {RouterBase.Route} The route parameters.
     */
    static get route() {
        const route = {...super.route};

        route.path = "/stream/countdown";

        return route;
    }

    // MARK: static async get
    /**
     * Processes the request.
     * @param {Express.Request} _req The request.
     * @param {Express.Response} res The response.
     * @returns {Promise<void>}
     */
    static async get(_req, res) {
        res.send(await Common.widget({css: ["/css/stream/countdown.css"], js: ["/js/stream/countdown.js"]}, "", StreamCountdownView.get()));
    }
}

module.exports = Countdown;
