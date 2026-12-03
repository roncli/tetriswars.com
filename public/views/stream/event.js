// MARK: class StreamEventView
/**
 * A class that represents the stream event widget.
 */
class StreamEventView {
    // MARK: static get
    /**
     * Gets the rendered page template.
     * @returns {string} An HTML string of the page.
     */
    static get() {
        return /* html */`
            <div id="slideshow">
                <div id="event">
                    <div class="title event"><span id="event-text"></span></div>
                </div>
                <div id="host">
                    <div class="title">Host: <span id="streamer-text"></span></div>
                    <div class="title"><img src="/images/twitch-40.png" /> <span id="twitch-text"></span></div>
                </div>
                <div id="website">
                    <div class="title"><img src="/images/website-40.png" /> tetriswars.com</div>
                </div>
                <div id="youtube">
                    <div class="title"><img src="/images/youtube-40.png" /> tetriswars.com/youtube</div>
                </div>
                <div id="discord">
                    <div class="title"><img src="/images/discord-40.png" /> tetriswars.com/discord</div>
                </div>
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.StreamEventView = StreamEventView;
} else {
    module.exports = StreamEventView;
}
