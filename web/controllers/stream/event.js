/**
 * @typedef {import("express").Request} Express.Request
 * @typedef {import("express").Response} Express.Response
 */

const Common = require("../../includes/common"),
    StreamEventView = require("../../../public/views/stream/event"),
    RouterBase = require("hot-router").RouterBase;

// MARK: class Event
/**
 * A controller for the stream event widget.
 */
class Event extends RouterBase {
    // MARK: static get route
    /**
     * Retrieves the route parameters for the controller.
     * @returns {RouterBase.Route} The route parameters.
     */
    static get route() {
        const route = {...super.route};

        route.path = "/stream/event";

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
        res.send(await Common.widget({css: ["/css/stream/event.css"], js: ["/js/stream/event.js"]}, "", StreamEventView.get()));
    }
}

module.exports = Event;
