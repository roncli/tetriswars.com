// MARK: class StreamEventWidget
/**
 * A class that provides functions for the stream event widget.
 */
class StreamEventWidget {
    /**
     * @type {number} The duration each slide is visible in milliseconds.
     */
    static #durationMs = 12000;

    /**
     * @type {number} The duration of the slide transition in milliseconds.
     */
    static #transitionMs = 700;

    /**
     * @type {number} The width of each slide in pixels.
     */
    static #slideWidth = 350;

    /**
     * @type {number} The height of each slide in pixels.
     */
    static #slideHeight = 125;

    /**
     * @type {HTMLElement} The slideshow container.
     */
    static #slideshow = null;

    /**
     * @type {HTMLElement[]} The slides in the slideshow.
     */
    static #slides = [];

    /**
     * @type {number} The number of slides.
     */
    static #slideCount = 0;

    /**
     * @type {number} The current slide index.
     */
    static #currentIndex = 0;

    /**
     * @type {boolean} Whether an animation is in progress.
     */
    static #animating = false;

    // MARK: static #setSizes
    /**
     * Sets the sizes of the slides.
     * @returns {void}
     */
    static #setSizes() {
        // Clone first child to the end for seamless looping.
        StreamEventWidget.#slideshow.appendChild(/** @type {HTMLElement} */(StreamEventWidget.#slides[0].cloneNode(true)));

        // Adjust font sizes to fit within slide width.
        for (const slide of StreamEventWidget.#slides) {
            for (const child of /** @type {HTMLElement[]} */(Array.from(slide.children))) {
                while (child.scrollWidth > StreamEventWidget.#slideWidth) {
                    const currentFontSize = parseFloat(window.getComputedStyle(child).fontSize);
                    child.style.fontSize = `${currentFontSize - 1}px`;
                    void child.offsetWidth;
                }
            }
        }

        // Set the total height of the slideshow container.
        StreamEventWidget.#slideshow.style.height = `${(StreamEventWidget.#slideCount + 1) * StreamEventWidget.#slideHeight}px`;
    }

    // MARK: static #advance
    /**
     * Advances to the next slide.
     * @returns {void}
     */
    static #advance() {
        if (StreamEventWidget.#animating) {
            return;
        }
        StreamEventWidget.#animating = true;

        StreamEventWidget.#currentIndex += 1;
        StreamEventWidget.#slideshow.style.transform = `translateY(${-StreamEventWidget.#currentIndex * StreamEventWidget.#slideHeight}px)`;

        // After transition, if we hit the clone, snap back to 0.
        StreamEventWidget.#slideshow.addEventListener("transitionend", StreamEventWidget.#onTransitionEnd);
    }

    // MARK: static #onTransitionEnd
    /**
     * Handles the end of a transition.
     * @returns {void}
     */
    static #onTransitionEnd() {
        StreamEventWidget.#slideshow.removeEventListener("transitionend", StreamEventWidget.#onTransitionEnd);
        if (StreamEventWidget.#currentIndex === StreamEventWidget.#slideCount) {
            StreamEventWidget.#slideshow.style.transition = "none";
            StreamEventWidget.#currentIndex = 0;
            StreamEventWidget.#slideshow.style.transform = "translateY(0px)";

            // Force reflow before restoring transition
            void StreamEventWidget.#slideshow.offsetHeight;
            StreamEventWidget.#slideshow.style.transition = `transform ${StreamEventWidget.#transitionMs}ms ease-in-out`;
        }
        StreamEventWidget.#animating = false;
    }

    // MARK: static setup
    /**
     * Sets up the slideshow widget.
     * @returns {void}
     */
    static setup() {
        StreamEventWidget.#slideshow = document.getElementById("slideshow");
        StreamEventWidget.#slides = Array.from(document.querySelectorAll("#slideshow > div"));
        StreamEventWidget.#slideCount = StreamEventWidget.#slides.length;

        // Set initial sizes.
        StreamEventWidget.#setSizes();

        // Start automatic loop
        setInterval(StreamEventWidget.#advance, StreamEventWidget.#durationMs);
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

        document.getElementById("event-text").innerHTML = getComputedStyle(document.documentElement).getPropertyValue("--event");
        document.getElementById("streamer-text").innerHTML = getComputedStyle(document.documentElement).getPropertyValue("--streamer");
        document.getElementById("twitch-text").innerHTML = getComputedStyle(document.documentElement).getPropertyValue("--twitch");

        StreamEventWidget.setup();
    }
}

StreamEventWidget.initialize();

if (typeof module === "undefined") {
    window.StreamEventWidget = StreamEventWidget;
} else {
    module.exports = StreamEventWidget;
}
