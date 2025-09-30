// src/commands/birthday_remove.mjs
import { SlashCommandBuilder } from 'discord.js';
import { brain, ensureBrainKeyExistsPromise } from 'bot-commons-utils/src/utils/brain.mjs';

export const data = new SlashCommandBuilder()
  .setName('birthday_remove')
  .setDescription('Remove your birthday');

export async function execute(interaction) {
  // defer to allow more processing time & keep reply ephemeral
  await interaction.deferReply({ ephemeral: true });

  const birthdays = await ensureBrainKeyExistsPromise('birthdays');

  if (birthdays[interaction.user.id]) {
    delete birthdays[interaction.user.id];
    await brain.write();
    await interaction.editReply({ content: '🗑️ Your birthday has been removed.' });
  } else {
    await interaction.editReply({ content: '❌ You don’t have a birthday set.' });
  }
}
