/**
 * @typedef {import("discord.js").GuildMember} DiscordJs.GuildMember
 */
/**
 * @typedef {import("../../types/node/publicVariables").PublicVariables<T>} PublicVariables<T>
 * @template {object} T
 */

const Discord = require("../discord"),
    mongoose = require("mongoose"),
    Session = require("./session");

// MARK: class User
/**
 * Represents a user.
 */
class User extends mongoose.Model {
    /** @type {mongoose.Document<any, any, PublicVariables<User>>} */
    #doc;

    /** @type {mongoose.Types.ObjectId} */
    _id;

    /** @type {string} */
    discordId;

    /** @type {string} */
    nickname;

    /** @type {string | undefined} */
    twitch;

    // MARK: static async getByDiscordId
    /**
     * Gets a user by their Discord ID.
     * @param {string} discordId The Discord ID to get the user by.
     * @returns {Promise<User>} The user with the given Discord ID.
     */
    static async getByDiscordId(discordId) {
        const doc = await this.findOne({discordId});
        return doc ? new User(doc) : void 0;
    }

    // MARK: static async getById
    /**
     * Gets a user by their ID.
     * @param {mongoose.Types.ObjectId} id The ID to get the user by.
     * @returns {Promise<User>} The user with the given ID.
     */
    static async getById(id) {
        const doc = await this.findById(id);
        return doc ? new User(doc) : void 0;
    }

    // MARK: constructor
    /**
     * Creates a new user.
     * @param {mongoose.Document<any, any, PublicVariables<User>>} [doc] The document to create the user from.
     */
    constructor(doc) {
        super();
        if (doc) {
            this.#doc = doc;
            Object.assign(this, doc.toObject());
        }
    }

    // MARK: getGuildMember
    /**
     * Gets the Discord guild member for the user.
     * @returns {DiscordJs.GuildMember} The Discord guild member for the user.
     */
    getGuildMember() {
        return Discord.findGuildMemberById(this.discordId);
    }

    // MARK: async logout
    /**
     * Logs the user out.
     * @returns {Promise<void>}
     */
    async logout() {
        if (this.#doc) {
            await Session.deleteByUserId(this._id);
        }
    }

    // MARK: async save
    /**
     * Saves the user.
     * @returns {Promise<User>} The saved user.
     */
    async save() {
        if (this.#doc) {
            Object.assign(this.#doc, this);
        } else {
            this.#doc = await User.model.create(this);
        }

        await this.#doc.save();
        Object.assign(this, this.#doc.toObject());
        return this;
    }
}

const Schema = new mongoose.Schema({
    discordId: {type: String, required: true},
    nickname: {type: String, required: true},
    twitch: {type: String, required: false}
}, {
    collection: "user"
});

Schema.loadClass(User);

const Model = mongoose.model("user", Schema);
User.model = Model;

module.exports = User;
