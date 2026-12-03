// MARK: GameConsistencyDuelPlayerView
/**
 * A class that represents a player in the consistency duel view.
 */
class GameConsistencyDuelPlayerView {
    static #Scores = typeof module === "undefined" ? window.GameConsistencyDuelScoresView : require("./scores");

    /**
     * Gets the rendered consistency duel player template.
     * @param {number} playerNum The player number.
     * @returns {string} An HTML string of the consistency duel player view.
     */
    static get(playerNum) {
        return /* html */`
            <div id="player${playerNum}" class="player">
                <div class="name">Player ${playerNum}</div>
                <div class="consistency-label">Consistency</div>
                <div class="consistency-value">0.00%</div>
                <div class="target-label">Target</div>
                <div class="target-value">0</div>
                <div class="dark"></div>
                ${GameConsistencyDuelPlayerView.#Scores.get()}
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.GameConsistencyDuelPlayerView = GameConsistencyDuelPlayerView;
} else {
    module.exports = GameConsistencyDuelPlayerView;
}
