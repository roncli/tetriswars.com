/**
 * @typedef {import("../../../types/browser/viewTypes").StreamersViewParameters} ViewTypes.StreamersViewParameters
 */

// MARK: class StreamersView
/**
 * A class that represents the streamers view.
 */
class StreamersView {
    // MARK: static get
    /**
     * Gets the rendered streamers template.
     * @param {ViewTypes.StreamersViewParameters} [data] The data for the streamers view.
     * @returns {string} An HTML string of the streamers view.
     */
    static get(data) {
    }
}

if (typeof module === "undefined") {
    window.StreamersView = StreamersView;
} else {
    module.exports = StreamersView;
}
