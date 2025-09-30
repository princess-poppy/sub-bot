import { REST } from 'discord.js';
import { Routes } from 'discord.js';
import { config } from 'dotenv';
config(); //for dotenv


const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_TOKEN);

// for global commands
rest.put(Routes.applicationCommands(process.env.DISCORD_CLIENT_ID), { body: [] })
  .then(() => console.log('Successfully deleted all application commands.'))
  .catch(console.error);
