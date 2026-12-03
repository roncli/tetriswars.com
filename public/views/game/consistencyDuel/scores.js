// MARK: GameConsistencyDuelScoreView
/**
 * A class that represents the score display in the consistency duel view.
 */
class GameConsistencyDuelScoresView {
    /**
     * Gets the rendered consistency duel score template.
     * @returns {string} An HTML string of the consistency duel score view.
     */
    static get() {
        return /* html */`
            <div class="scores">
                <div class="current-game-score">0</div>
                <div class="score-history"></div>
                <div class="dropped-game-label">Dropped Game</div>
                <div class="dropped-game">0</div>
                <div class="average-label">Average</div>
                <div class="average">0</div>
                <div class="rank">#1</div>
                <div class="score">0.000%</div>
            </div>
        `;
    }
}

if (typeof module === "undefined") {
    window.GameConsistencyDuelScoresView = GameConsistencyDuelScoresView;
} else {
    module.exports = GameConsistencyDuelScoresView;
}
