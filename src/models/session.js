/**
 * @typedef {import("../../types/node/publicVariables").PublicVariables<T>} PublicVariables<T>
 * @template {object} T
 */

const mongoose = require("mongoose");

// MARK: class Session
/**
 * Represents a session for a logged in user.
 */
class Session extends mongoose.Model {
    /** @type {mongoose.Document<any, any, PublicVariables<Session>>} */
    #doc;

    /** @type {mongoose.Types.ObjectId} */
    _id;

    /** @type {string} */
    ip;

    /** @type {Date} */
    expires;

    /** @type {mongoose.Types.ObjectId} */
    userId;

    // MARK: static async deleteByUserId
    /**
     * Deletes all sessions for a given user ID.
     * @param {mongoose.Types.ObjectId} userId The user ID to delete sessions for.
     * @returns {Promise<void>}
     */
    static async deleteByUserId(userId) {
        await Session.model.deleteMany({userId});
    }

    // MARK: static async getById
    /**
     * Finds a session by its ID.
     * @param {string} id The ID of the session to find.
     * @returns {Promise<Session>} The session, if found.
     */
    static async getById(id) {
        const doc = await Session.model.findById(id);
        return doc ? new Session(doc) : void 0;
    }

    // MARK: constructor
    /**
     * Creates a new session.
     * @param {mongoose.Document<any, any, PublicVariables<Session>>} [doc] The document to create the session from.
     */
    constructor(doc) {
        super();
        if (doc) {
            this.#doc = doc;
            Object.assign(this, doc.toObject());
        }
    }

    // MARK: async delete
    /**
     * Deletes the session from the database.
     * @returns {Promise<void>}
     */
    async delete() {
        await Session.model.deleteOne({_id: this._id});
        this.#doc = void 0;
        this._id = void 0;
    }

    // MARK: isExpired
    /**
     * Determines whether the session is expired, or has no expiration date.
     * @returns {boolean} Whether the session is expired.
     */
    isExpired() {
        return !this.expires || this.expires.getTime() < Date.now();
    }

    // MARK: async save
    /**
     * Saves the session.
     * @returns {Promise<Session>} The saved session.
     */
    async save() {
        if (this.#doc) {
            Object.assign(this.#doc, this);
        } else {
            this.#doc = await Session.model.create(this);
        }

        await this.#doc.save();
        Object.assign(this, this.#doc.toObject());
        return this;
    }
}

const Schema = new mongoose.Schema({
    ip: {type: String, required: true},
    expires: {type: Date, required: true},
    userId: {type: mongoose.Types.ObjectId, required: true, ref: "user"}
}, {
    collection: "session"
});

Schema.loadClass(Session);

const Model = mongoose.model("session", Schema);
Session.model = Model;

module.exports = Session;
