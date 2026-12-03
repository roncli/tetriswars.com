// MARK: class StreamCountdownWidget

/**
 * A class that provides functions for the stream countdown widget.
 */
class StreamCountdownWidget {
    /**
     * @type {HTMLElement} The countdown timer element.
     */
    static #timer = null;

    /**
     * @type {number} The countdown timer in seconds.
     */
    static #duration = 0;

    /**
     * @type {number} The end time in milliseconds since the Unix epoch.
     */
    static #endTime = 0;

    // MARK: static #updateTimer
    /**
     * Updates the countdown timer display.
     * @returns {void}
     */
    static #updateTimer() {
        const now = Date.now();
        const remainingTime = Math.max(0, StreamCountdownWidget.#endTime - now);
        StreamCountdownWidget.#duration = Math.round(remainingTime / 1000);

        const hours = Math.floor(StreamCountdownWidget.#duration / 3600);
        const minutes = Math.floor(StreamCountdownWidget.#duration % 3600 / 60);
        const seconds = Math.floor(StreamCountdownWidget.#duration % 60);

        if (hours > 0) {
            StreamCountdownWidget.#timer.textContent = `${hours}:${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        } else if (minutes > 0) {
            StreamCountdownWidget.#timer.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        } else {
            StreamCountdownWidget.#timer.textContent = `${seconds}`;
        }

        if (remainingTime > 0) {
            setTimeout(StreamCountdownWidget.#updateTimer, remainingTime % 1000);
        } else {
            StreamCountdownWidget.#timer.textContent = "0";
        }
    }

    // MARK: static async initialize
    /**
     * Initializes the widget after ensuring all resources are loaded.
     * @returns {Promise<void>}
     */
    static async initialize() {
        // Ensure DOM is loaded.
        if (document.readyState === "loading") {
            await new Promise((resolve) => {
                document.addEventListener("DOMContentLoaded", resolve, {once: true});
            });
        }

        // Ensure external resources are loaded.
        if (document.readyState !== "complete") {
            await new Promise((resolve) => {
                window.addEventListener("load", resolve, {once: true});
            });
        }

        // Ensure fonts are loaded.
        if (document.fonts && document.fonts.ready) {
            await document.fonts.ready;
        }

        setTimeout(() => {
            StreamCountdownWidget.#timer = document.getElementById("timer");
            StreamCountdownWidget.#duration = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--duration"), 10);
            StreamCountdownWidget.#endTime = Date.now() + StreamCountdownWidget.#duration * 1000;

            StreamCountdownWidget.#updateTimer();
        }, 1000);
    }
}

StreamCountdownWidget.initialize();

if (typeof module === "undefined") {
    window.StreamCountdownWidget = StreamCountdownWidget;
} else {
    module.exports = StreamCountdownWidget;
}
