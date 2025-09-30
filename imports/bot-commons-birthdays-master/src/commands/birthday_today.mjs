// src/commands/birthday_today.mjs
import { PermissionFlagsBits, SlashCommandBuilder } from 'discord.js';
import { getTodayBirthdays, sendBirthdayAlert } from '../utils/birthday.mjs';

export const data = new SlashCommandBuilder()
  .setName('birthday_today')
  .setDescription('A temporary command to post all birthday alerts for today in the configured channel')
  .setDefaultMemberPermissions(PermissionFlagsBits.Administrator);

export async function execute(interaction, bot) {
  // keep the command reply quiet to avoid channel spam
  await interaction.deferReply({ ephemeral: true });

  const todayList = await getTodayBirthdays();
  if (!todayList || todayList.length === 0) {
    console.log("No birthdays today.");
    return;
  }

  for (const entry of todayList) {
    console.log("Birthday Today!");
    await sendBirthdayAlert(bot, entry);
  }

  await interaction.editReply(`Posted birthday alerts 🎂`);
}
