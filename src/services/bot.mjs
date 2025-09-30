import {Client, Guild, TextChannel} from 'discord.js';

export class Bot {
    /** @var {Client<true>} */
    client;

    /** @var {Guild} */
    guild;

    /** @var {string} */
    botRoot;
}

/** Container for accessing global services. */
export const bot = new Bot();
