/**
 * @typedef {import("../../../types/browser/viewTypes").StreamWidgetViewParameters} ViewTypes.StreamWidgetViewParameters
 */

// MARK: class WidgetView
/**
 * A class that represents the widget template.
 */
class StreamWidgetView {
    // MARK: static get
    /**
     * Gets the rendered page template.
     * @param {ViewTypes.StreamWidgetViewParameters} data The data to render the page with.
     * @returns {string} An HTML string of the page.
     */
    static get(data) {
        const {head, html} = data;

        return /* html */`
            <html>
                <head>
                    <meta charset="utf-8">
                    <meta name="robots" content="noindex,nofollow" />
                    ${head}
                </head>
                <body>
                    <div id="body">
                        ${html}
                    </div>
                </body>
            </html>
        `;
    }
}

if (typeof module === "undefined") {
    window.StreamWidgetView = StreamWidgetView;
} else {
    module.exports = StreamWidgetView;
}
