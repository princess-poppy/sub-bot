// src/commands/birthday_add.mjs
import { SlashCommandBuilder } from 'discord.js';
import { EmbedBuilder } from 'discord.js';
import { brain, ensureBrainKeyExistsPromise } from 'bot-commons-utils/src/utils/brain.mjs';
import { formatDate } from '../utils/utils.mjs';

export const data = new SlashCommandBuilder()
  .setName('birthday_add')
  .setDescription('Add or update your birthday')
  .addIntegerOption(option =>
    option
      .setName('month')
      .setDescription('Month of your birthday (1–12)')
      .setRequired(true)
      .setMinValue(1)
      .setMaxValue(12)
  )
  .addIntegerOption(option =>
    option
      .setName('day')
      .setDescription('Day of your birthday (1–31)')
      .setRequired(true)
      .setMinValue(1)
      .setMaxValue(31)
  )
  .addIntegerOption(option =>
    option
      .setName('year')
      .setDescription('Year of your birth (optional)')
      .setRequired(false)
  );

export async function execute(interaction) {
  const month = interaction.options.getInteger('month');
  const day = interaction.options.getInteger('day');
  const year = interaction.options.getInteger('year') ?? null;

  if (!isValidMonthDay(month, day, year)) {
    // send ephemeral error before deferring
    const invalid = formatDate(month, day, null);
    return interaction.reply({
      content: `❌ ${invalid} is not a valid date. Please enter a real month/day combo.`,
      ephemeral: true
    });
  }

  // defer to allow more processing time
  await interaction.deferReply();

  const handle = interaction.member.displayName;
  // get the birthdays object back
  const birthdays = await ensureBrainKeyExistsPromise('birthdays');

  // store/overwrite this user’s birthday
  birthdays[interaction.user.id] = {
    user_id: interaction.user.id,
    handle,
    month,
    day,
    year
  };
  await brain.write();

  // format date for display
  const formatted = formatDate(month, day, year);

  // build excited embed
  const embed = new EmbedBuilder()
    .setTitle('🎉 Birthday Set! 🎉')
    .setDescription(`I'll remember your birthday is **${formatted}**.
I'll make sure to send a message on your special day!`)
    .addFields(
      {
        name: '➕ Add or update yours',
        value: '`/birthday_add <month> <day> [year]`'
      },
      {
        name: '➖ Remove your birthday',
        value: '`/birthday_remove`'
      }
    )
    .setFooter({ text: 'Want to see everyone’s birthdays? Try /birthday_list' })
    .setTimestamp();

  await interaction.editReply({ embeds: [embed] });
}


/**
 * Returns true only if (month, day, year) is a real date.
 * If year is null, we use 2000 (a leap year) so Feb 29 is allowed.
 */
function isValidMonthDay(month, day, year) {
  const testYear = year || 2000;
  const d = new Date(testYear, month - 1, day);
  return (
    d.getFullYear() === testYear &&
    d.getMonth() === month - 1 &&
    d.getDate() === day
  );
}
