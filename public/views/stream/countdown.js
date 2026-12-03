// MARK: class StreamCountdownView
/**
 * A class that represents the stream event widget.
 */
class StreamCountdownView {
    // MARK: static get
    /**
     * Gets the rendered page template.
     * @returns {string} An HTML string of the page.
     */
    static get() {
        return /* html */`
            <div id="timer">&nbsp;</div>
        `;
    }
}

if (typeof module === "undefined") {
    window.StreamCountdownView = StreamCountdownView;
} else {
    module.exports = StreamCountdownView;
}
