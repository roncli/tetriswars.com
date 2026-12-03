// MARK: class UnauthorizedView
/**
 * A class that represents the 401 view.
 */
class UnauthorizedView {
    // MARK: static get
    /**
     * Gets the rendered unauthorized template.
     * @param {{message: string}} [data] The data for the unauthorized view.
     * @returns {string} An HTML string of the unauthorized view.
     */
    static get(data) {
        const {message} = data || {message: "Authentication is required."};

        return /* html */`
            <div id="error">
                <h1>401 - He's gonna hang the L, and he's gonna take the L!</h1>
                <div>${message}</div>
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.UnauthorizedView = UnauthorizedView;
} else {
    module.exports = UnauthorizedView;
}
