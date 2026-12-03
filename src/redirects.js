const path = require("path");

/** @type {{[x: string]: {type: "permanent"|"temporary"|"file", path: string, contentType?: string}}} */
module.exports = {
    "/twitch": {
        type: "permanent",
        path: "https://twitch.tv/tetriswars"
    },
    "/youtube": {
        type: "permanent",
        path: "https://youtube.com/@TetrisWars"
    },
    "/discord": {
        type: "permanent",
        path: "https://discord.gg/baUFXhC7tt"
    },
    "/matcherino": {
        type: "temporary",
        path: "https://matcherino.com/tournaments/208143"
    },
    "/css/reset.css": {
        type: "file",
        path: path.join(__dirname, "../node_modules/the-new-css-reset/css/reset.css"),
        contentType: "text/css"
    }
};
