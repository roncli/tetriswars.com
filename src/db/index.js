const mongoose = require("mongoose");

// MARK: class Db
/**
 * A class that handles setting up the database.
 */
class Db {
    static #currentMigration = 0;

    /** @type {mongoose.Mongoose} */
    static #client;

    /** @type {mongoose.mongo.Db} */
    static #db;

    // MARK: static fromLong
    /**
     * Converts a value from a MongoDb.Long to a number.
     * @param {mongoose.mongo.Long|number} val The number.
     * @returns {number} The number.
     */
    static fromLong(val) {
        return typeof val === "number" ? val : val.toNumber();
    }

    // MARK: static toLong
    /**
     * Converts a value from a number to a MongoDb.Long.
     * @param {mongoose.mongo.Long|number} val The number.
     * @returns {mongoose.mongo.Long} The number.
     */
    static toLong(val) {
        return typeof val === "number" ? mongoose.mongo.Long.fromNumber(val) : val;
    }

    // MARK: static async get
    /**
     * Gets the database object.
     * @returns {Promise<mongoose.mongo.Db>} The database.
     */
    static async get() {
        if (!Db.#client) {
            Db.#client = await mongoose.connect(`mongodb+srv://web_wars:${process.env.WEB_WARS_PASSWORD}@${process.env.ATLAS_CLUSTER_URL}/${process.env.ATLAS_DATABASE_NAME}`, {
                promoteLongs: false,
                retryWrites: true,
                writeConcern: {w: "majority"},
                appName: "db-tetriswars-com"
            });
        }

        if (!Db.#db) {
            Db.#db = Db.#client.connection.db;
        }

        return Db.#db;
    }

    // MARK: static async startup
    /**
     * Performs operations at startup to ensure the database is ready.
     * @returns {Promise<void>}
     */
    static async startup() {
        if (!Db.#db) {
            await Db.get();
        }

        // Setup the database if it's not setup yet.
        if (!await Db.#db.listCollections().hasNext()) {
            await Db.initialize();
        }

        // Run migrations.
        if (Db.#currentMigration > 0) {
            const migrationExists = await Db.#db.listCollections({name: "migration"}).hasNext();
            if (migrationExists) {
                const migration = await Db.#db.collection("migration").findOne({}, {projection: {_id: 0, current: 1}});
                if (migration.current < Db.#currentMigration) {
                    await Db.migrations(migration.current);
                }
            } else {
                await Db.migrations(0);
            }
        }
    }

    // MARK: static async initialize
    /**
     * Initializes the database.
     * @returns {Promise<void>}
     */
    static async initialize() {
        if (!Db.#db) {
            await Db.get();
        }

        // Create Session collection.
        await Db.#db.createCollection("session", {
            validator: {
                $jsonSchema: {
                    bsonType: "object",
                    required: ["_id", "ip", "userId"],
                    additionalProperties: false,
                    properties: {
                        _id: {
                            bsonType: "objectId"
                        },
                        ip: {
                            bsonType: "string"
                        },
                        expires: {
                            bsonType: "date"
                        },
                        userId: {
                            bsonType: "objectId"
                        }
                    }
                }
            }
        });

        // Create User collection.
        await Db.#db.createCollection("user", {
            validator: {
                $jsonSchema: {
                    bsonType: "object",
                    required: ["_id", "discordId", "nickname"],
                    additionalProperties: false,
                    properties: {
                        _id: {
                            bsonType: "objectId"
                        },
                        discordId: {
                            bsonType: "string"
                        },
                        nickname: {
                            bsonType: "string"
                        },
                        twitch: {
                            bsonType: "string"
                        }
                    }
                }
            }
        });
    }

    // MARK: static async migrations
    /**
     * Runs any necessary migrations.
     * @param {number} current The current migration version.
     * @returns {Promise<void>}
     */
    static async migrations(current) {
        // Create Migration collection if it doesn't exist.
        const migrationExists = await Db.#db.listCollections({name: "migration"}).hasNext();
        if (!migrationExists) {
            await Db.#db.createCollection("migration", {
                validator: {
                    $jsonSchema: {
                        bsonType: "object",
                        required: ["_id", "current"],
                        additionalProperties: false,
                        properties: {
                            _id: {
                                bsonType: "objectId"
                            },
                            current: {
                                bsonType: "int"
                            }
                        }
                    }
                }
            });

            // Insert initial migration document.
            await Db.#db.collection("migration").insertOne({current: 0});
        }

        // Get the migration in the database and determine if any need to be ran.
        const migration = await Db.#db.collection("migration").findOne();
        if (migration.current < current) {
            // Run migrations sequentially.
            await Array(current - migration.current).fill().reduce((promise, _value, index) => promise.then(async () => {
                const i = migration.current + 1 + index;
                const Migration = require(`./migrations/${i}.js`);
                await Migration.up(Db.#db);
                await Db.#db.collection("migration").findOneAndUpdate({}, {$set: {current: i}});
            }), Promise.resolve());
        }
    }
}

module.exports = Db;
