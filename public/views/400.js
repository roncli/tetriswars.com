// MARK: class BadRequestView
/**
 * A class that represents the 400 view.
 */
class BadRequestView {
    // MARK: static get
    /**
     * Gets the rendered bad request template.
     * @param {{message: string}} [data] The data for the bad request view.
     * @returns {string} An HTML string of the bad request view.
     */
    static get(data) {
        const {message} = data || {message: "The request could not be understood by the server."};

        return /* html */`
            <div id="error">
                <h1>400 - Tommy's gotta be careful!</h1>
                <div>${message}</div>
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.BadRequestView = BadRequestView;
} else {
    module.exports = BadRequestView;
}
