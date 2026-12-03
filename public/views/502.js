// MARK: class BadGatewayView
/**
 * A class that represents the 502 view.
 */
class BadGatewayView {
    // MARK: static get
    /**
     * Gets the rendered bad gateway template.
     * @param {{message: string}} [data] The data for the bad gateway view.
     * @returns {string} An HTML string of the bad gateway view.
     */
    static get(data) {
        const {message} = data || {message: "The server received an invalid response from an upstream server."};

        return /* html */`
            <div id="error">
                <h1>502 - That request came straight out of a sewage plant!</h1>
                <div>${message}</div>
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.BadGatewayView = BadGatewayView;
} else {
    module.exports = BadGatewayView;
}
