// src/bot.mjs
import { Client, GatewayIntentBits, Partials } from 'discord.js';
import path from 'node:path';
import {bot} from './services/bot.mjs';
import {
  firstSteps,
  registerCommands,
  registerEvents,
  registerScripts,
  registerCronJobs,
  loginBot,
  setupGracefulShutdown
} from 'bot-commons-utils/src/utils/botSetup.mjs';
import {registerReactRole} from 'bot-commons-react-role/src/utils/reactionRole.mjs';

// Define the bot's root directory
bot.botRoot = path.resolve('.');

// Initialize Brain, check environment variables, etc
await firstSteps(bot);

// Create a new client instance
bot.client = new Client({
  partials: [Partials.Message, Partials.Channel, Partials.Reaction],
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
});

// Register all commands in the folder
await registerCommands(bot);
// Register events
await registerEvents(bot);
// Register scripts in the folder
await registerScripts(bot);
// Register all cron jobs in the folder
await registerCronJobs(bot);


// Register the reaction role
await registerReactRole(bot);

// Log bot into Discord, set Guild in Bot service
await loginBot(bot);

// Stop the bot when the process is closed (via Ctrl-C).
setupGracefulShutdown(bot);
