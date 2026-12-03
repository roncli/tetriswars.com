// MARK: class GameConsistencyDuelView
/**
 * A class that represents the consistency duel view.
 */
class GameConsistencyDuelView {
    static #Event = typeof module === "undefined" ? window.StreamEventView : require("../../stream/event");
    static #Player = typeof module === "undefined" ? window.GameConsistencyDuelPlayerView : require("./player");

    /**
     * Gets the rendered consistency duel template.
     * @returns {string} An HTML string of the consistency duel view.
     */
    static get() {
        return /* html */`
            <div id="consistency-duel">
                <div id="background">
                    ${GameConsistencyDuelView.#Player.get(1)}
                    ${GameConsistencyDuelView.#Player.get(2)}
                    ${GameConsistencyDuelView.#Player.get(3)}
                    ${GameConsistencyDuelView.#Player.get(4)}
                    ${GameConsistencyDuelView.#Player.get(5)}
                    ${GameConsistencyDuelView.#Player.get(6)}
                    ${GameConsistencyDuelView.#Player.get(7)}
                    ${GameConsistencyDuelView.#Player.get(8)}
                </div>
                ${GameConsistencyDuelView.#Event.get()}
                <div class="game"></div>
                <div class="seed"></div>
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.GameConsistencyDuelView = GameConsistencyDuelView;
} else {
    module.exports = GameConsistencyDuelView;
}
