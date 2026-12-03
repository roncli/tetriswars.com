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
        path: "https://matcherino.com/tournaments/228556"
    },
    "/register": {
        type: "temporary",
        path: "https://forms.cloud.microsoft/r/RFKW17ZRPv"
    }
};
