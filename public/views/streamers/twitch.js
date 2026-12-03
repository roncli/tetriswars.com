// MARK: class StreamersTwitchView
/**
 * A class that represents the streamers Twitch view.
 */
class StreamersTwitchView {
    // MARK: static get
    /**
     * Gets the rendered streamers Twitch template.
     * @returns {string} An HTML string of the streamers Twitch view.
     */
    static get() {
        return /* html */`
            <div id="streamers-twitch">
                <h1>Twitch Handle</h1>
                <div>It looks like you haven't linked your Twitch account on Discord.  Your Twitch handle is needed to display on stream when you are hosting.  Please enter your Twitch handle below.</div>
                <div class="flex">
                    <input type="text" id="twitch" placeholder="Enter your Twitch handle">
                    <button id="save">Save</button>
                </div>
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.StreamersTwitchView = StreamersTwitchView;
} else {
    module.exports = StreamersTwitchView;
}
