// src/commands/birthday_list.mjs
import { SlashCommandBuilder } from 'discord.js';
import { ensureBrainKeyExistsPromise } from 'bot-commons-utils/src/utils/brain.mjs';
import { formatBirthdayEntry } from '../utils/utils.mjs';
import _ from 'lodash';

export const data = new SlashCommandBuilder()
  .setName('birthday_list')
  .setDescription('List all birthdays in this server');

export async function execute(interaction) {
  // defer to allow more processing time
  await interaction.deferReply({ ephemeral: false });

  const birthdays = await ensureBrainKeyExistsPromise('birthdays');
  const all = Object.values(birthdays);
  const serverMembers = interaction.guild.members.cache;

  // filter out users who’ve left
  const valid = all.filter(entry => serverMembers.has(entry.user_id));

  if (valid.length === 0) {
    await interaction.editReply({ content: 'No birthdays have been set yet in this server.' });
    return;
  }

  // sort by handle (nickname/server‐name)
  const sorted = _.sortBy(valid, 'handle');
  const lines = sorted.map(formatBirthdayEntry);
  await interaction.editReply({ content: lines.join('\n') });
}
