const DiscordJs = require("discord.js"),
    events = require("events"),
    fs = require("fs/promises"),
    Log = require("@roncli/node-application-insights-logger"),
    path = require("path"),
    Rest = require("@discordjs/rest"),
    util = require("util");

// MARK: class Discord
/**
 * A static class that handles all Discord.js interctions.
 */
class Discord {
    static #discord = new DiscordJs.Client({
        intents: [
            DiscordJs.GatewayIntentBits.DirectMessages,
            DiscordJs.GatewayIntentBits.Guilds,
            DiscordJs.GatewayIntentBits.GuildMessagePolls,
            DiscordJs.GatewayIntentBits.GuildMessageReactions
        ],
        rest: {
            retries: 999999999
        }
    });

    static #eventEmitter = new events.EventEmitter();

    /** @type {DiscordJs.Guild} */
    static #guild;

    static #readied = false;

    /** @type {DiscordJs.Role} */
    static #ctwRestreamersRole;

    // MARK: static get channels
    /**
     * Returns the channels on the server.
     * @returns {DiscordJs.Collection<string, Extract<DiscordJs.Channel, {guild: DiscordJs.Guild}>>} The channels.
     */
    static get channels() {
        if (Discord.#guild) {
            return Discord.#guild.channels.cache;
        }

        return new DiscordJs.Collection();
    }

    // MARK: static get events
    /**
     * Returns the EventEmitter for Discord events.
     * @returns {events.EventEmitter} The EventEmitter object.
     */
    static get events() {
        return Discord.#eventEmitter;
    }

    // MARK: static get icon
    /**
     * Returns the guild's icon.
     * @returns {string} The URL of the icon.
     */
    static get icon() {
        if (Discord.#discord && Discord.#discord.ws && Discord.#discord.ws.status === 0) {
            return Discord.#discord.user.displayAvatarURL();
        }

        return void 0;
    }

    // MARK: static get id
    /**
     * Returns the server ID.
     * @returns {string} The ID of the server.
     */
    static get id() {
        if (Discord.#guild) {
            return Discord.#guild.id;
        }

        return void 0;
    }

    // MARK: static startup
    /**
     * Sets up Discord events.  Should only ever be called once.
     * @returns {void}
     */
    static startup() {
        Discord.#discord.on("clientReady", async () => {
            Log.verbose("Connected to Discord.");

            Discord.#guild = Discord.#discord.guilds.cache.find((g) => g.name === process.env.DISCORD_GUILD);

            Discord.#ctwRestreamersRole = Discord.#guild.roles.cache.find((r) => r.name === "CTW Restreamers");

            const files = await fs.readdir(path.join(__dirname, "commands")),
                commands = [];

            for (const file of files) {
                const commandFile = require(`./commands/${file}`);

                /** @type {DiscordJs.SlashCommandBuilder} */
                const command = commandFile.command();

                commands.push(command);
            }

            try {
                const rest = new Rest.REST().setToken(process.env.DISCORD_TOKEN);

                await rest.put(DiscordJs.Routes.applicationGuildCommands(process.env.DISCORD_CLIENTID, Discord.#guild.id), {body: commands});
            } catch (err) {
                Log.error("Error adding slash commands.", {err});
            }

            Discord.#eventEmitter.emit("ready");

            if (!Discord.#readied) {
                Discord.#readied = true;
            }
        });

        Discord.#discord.on("disconnect", (ev) => {
            Log.error("Disconnected from Discord.", {err: ev instanceof Error ? ev : new Error(util.inspect(ev))});
        });

        Discord.#discord.on("interactionCreate", (interaction) => {
            Discord.#eventEmitter.emit("interactionCreate", interaction);
        });

        Discord.#discord.on("error", (err) => {
            if (err.message === "read ECONNRESET") {
                // Swallow this error, see https://github.com/discordjs/discord.js/issues/3043#issuecomment-465543902
                return;
            }

            Log.error("Discord error.", {err});
        });
    }

    // MARK: static async connect
    /**
     * Connects to Discord.
     * @returns {Promise<void>}
     */
    static async connect() {
        Log.verbose("Connecting to Discord...");

        try {
            await Discord.#discord.login();
        } catch (err) {
            Log.error("Error connecting to Discord, will automatically retry.", {err});
        }
    }

    // MARK: static isConnected
    /**
     * Determines whether the bot is connected to Discord.
     * @returns {boolean} Whether the bot is connected to Discord.
     */
    static isConnected() {
        return Discord.#discord && Discord.#discord.ws && Discord.#guild ? Discord.#discord.ws.status === 0 : false;
    }

    // MARK: static async queue
    /**
     * Queues a message to be sent.
     * @param {string} message The message to be sent.
     * @param {DiscordJs.TextChannel|DiscordJs.DMChannel|DiscordJs.GuildMember} channel The channel to send the message to.
     * @returns {Promise<DiscordJs.Message>} A promise that returns the sent message.
     */
    static async queue(message, channel) {
        if (channel.id === Discord.#discord.user.id) {
            return void 0;
        }

        let msg;
        try {
            msg = await Discord.richQueue(Discord.embedBuilder({description: message}), channel);
        } catch { }
        return msg;
    }

    // MARK: static embedBuilder
    /**
     * Gets a new DiscordJs EmbedBuilder object.
     * @param {DiscordJs.EmbedData} [options] The options to pass.
     * @returns {DiscordJs.EmbedBuilder} The EmbedBuilder object.
     */
    static embedBuilder(options) {
        const embed = new DiscordJs.EmbedBuilder(options);

        embed.setFooter({text: embed.data && embed.data.footer ? embed.data.footer.text : "Classic Tetris Wars", iconURL: Discord.icon});

        if (!embed.data || !embed.data.color) {
            embed.setColor(0x061e70);
        }

        if (!embed.data || !embed.data.timestamp) {
            embed.setTimestamp(new Date());
        }

        return embed;
    }

    // MARK: static async richQueue
    /**
     * Queues a rich embed message to be sent.
     * @param {DiscordJs.EmbedBuilder} embed The message to be sent.
     * @param {DiscordJs.TextChannel|DiscordJs.DMChannel|DiscordJs.GuildMember} channel The channel to send the message to.
     * @returns {Promise<DiscordJs.Message>} A promise that returns the sent message.
     */
    static async richQueue(embed, channel) {
        if (channel.id === Discord.#discord.user.id) {
            return void 0;
        }

        if (embed && embed.data && embed.data.fields) {
            embed.data.fields.forEach((field) => {
                if (field.value && field.value.length > 1024) {
                    field.value = field.value.substring(0, 1024);
                }
            });
        }

        let msg;
        try {
            const msgSend = await channel.send({embeds: [embed]});

            if (msgSend instanceof Array) {
                [msg] = msgSend;
            } else {
                msg = msgSend;
            }
        } catch { }
        return msg;
    }

    // MARK: static async richEdit
    /**
     * Edits a rich embed message.
     * @param {DiscordJs.Message} message The posted message to edit.
     * @param {DiscordJs.EmbedBuilder} embed The message to change the posted message to.
     * @returns {Promise<void>}
     */
    static async richEdit(message, embed) {
        embed.setFooter({text: embed.data && embed.data.footer ? embed.data.footer.text : "Classic Tetris Wars", iconURL: Discord.icon});

        if (embed && embed.data && embed.data.fields) {
            embed.data.fields.forEach((field) => {
                if (field.value && field.value.length > 1024) {
                    field.value = field.value.substring(0, 1024);
                }
            });
        }

        embed.data.color = message.embeds[0].color;

        if (!embed.data || !embed.data.timestamp) {
            embed.setTimestamp(new Date());
        }

        await message.edit({embeds: [embed]});
    }

    // MARK: static createChannel
    /**
     * Creates a new channel on the Discord server.
     * @param {string} name The name of the channel.
     * @param {DiscordJs.ChannelType.GuildCategory | DiscordJs.ChannelType.GuildText | DiscordJs.ChannelType.GuildVoice} type The type of channel to create.
     * @param {DiscordJs.PermissionOverwrites[]|DiscordJs.ChannelCreationOverwrites[]} [overwrites] The permissions that should overwrite the default permission set.
     * @param {string} [reason] The reason the channel is being created.
     * @returns {Promise<DiscordJs.TextChannel | DiscordJs.NewsChannel | DiscordJs.VoiceChannel | DiscordJs.CategoryChannel | DiscordJs.StageChannel>} The created channel.
     */
    static createChannel(name, type, overwrites, reason) {
        if (!Discord.#guild) {
            return void 0;
        }
        return Discord.#guild.channels.create({name, type, permissionOverwrites: overwrites, reason});
    }

    // MARK: static findCategoryByName
    /**
     * Finds a Discord category by its name.
     * @param {string} name The name of the category.
     * @returns {DiscordJs.CategoryChannel} The Discord category.
     */
    static findCategoryByName(name) {
        return /** @type {DiscordJs.CategoryChannel} */(Discord.channels.find((c) => c.name === name && c.type === DiscordJs.ChannelType.GuildCategory));
    }

    // MARK: static findChannelByName
    /**
     * Finds a Discord channel by its name.
     * @param {string} name The name of the channel.
     * @returns {DiscordJs.GuildChannel | DiscordJs.ThreadChannel} The Discord channel.
     */
    static findChannelByName(name) {
        return Discord.channels.find((c) => c.name === name);
    }

    // MARK: static findGuildMemberById
    /**
     * Returns the Discord user in the guild by their Discord ID.
     * @param {string} id The ID of the Discord user.
     * @returns {DiscordJs.GuildMember} The guild member.
     */
    static findGuildMemberById(id) {
        if (!Discord.#guild) {
            return void 0;
        }
        return Discord.#guild.members.cache.find((m) => m.id === id);
    }

    // MARK: static findRoleByName
    /**
     * Finds a Discord role by its name.
     * @param {string} name The name of the role.
     * @returns {DiscordJs.Role} The Discord role.
     */
    static findRoleByName(name) {
        if (!Discord.#guild) {
            return void 0;
        }
        return Discord.#guild.roles.cache.find((r) => r.name === name);
    }

    // MARK: static findTextChannelByName
    /**
     * Finds a Discord text channel by its name.
     * @param {string} name The name of the channel.
     * @returns {DiscordJs.TextChannel} The Discord text channel.
     */
    static findTextChannelByName(name) {
        return /** @type {DiscordJs.TextChannel} */(Discord.channels.find((c) => c.name === name && c.type === DiscordJs.ChannelType.GuildText));
    }

    // MARK: static findUserById
    /**
     * Finds a Discord user by user ID.
     * @param {string} id The user ID.
     * @returns {Promise<DiscordJs.User>} A promise that returns the user.
     */
    static findUserById(id) {
        return Discord.#discord.users.fetch(id, {cache: false});
    }

    // MARK: static getName
    /**
     * Returns the user's display name if they are a guild member, or a username if they are a user.
     * @param {DiscordJs.GuildMember|DiscordJs.User} user The user to get the name for.
     * @returns {string} The name of the user.
     */
    static getName(user) {
        return user instanceof DiscordJs.GuildMember ? user.displayName : user.username;
    }

    // MARK: static isCTWRestreamer
    /**
     * Determines whether the user is a CTW Restreamer.
     * @param {DiscordJs.GuildMember} member The user to check.
     * @returns {boolean} Whether the user is a CTW Restreamer.
     */
    static isCTWRestreamer(member) {
        return Boolean(member && Discord.#ctwRestreamersRole.members.find((m) => m.id === member.id));
    }
}

module.exports = Discord;
