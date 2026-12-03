// MARK: class ForbiddenView
/**
 * A class that represents the 403 view.
 */
class ForbiddenView {
    // MARK: static get
    /**
     * Gets the rendered forbidden template.
     * @param {{message: string}} [data] The data for the forbidden view.
     * @returns {string} An HTML string of the forbidden view.
     */
    static get(data) {
        const {message} = data || {message: "You do not have permission to access this resource."};

        return /* html */`
            <div id="error">
                <h1>403 - Don't worry about it!</h1>
                <div>${message}</div>
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.ForbiddenView = ForbiddenView;
} else {
    module.exports = ForbiddenView;
}
