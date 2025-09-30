// src/commands/removeReactRoleFromMessage.mjs
import { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, PermissionFlagsBits } from 'discord.js';
import {brain} from 'bot-commons-utils/src/utils/brain.mjs';
import {resetRoleManager} from '../utils/reactionRole.mjs';
import { extractMessageId } from 'bot-commons-utils/src/utils/messageIdExtractor.mjs';

export const data = new SlashCommandBuilder()
  .setName('remove-react-role-from-message')
  .setDescription('Remove a reaction role from a message.')
  .addStringOption(option =>
    option.setName('link')
      .setDescription('The message link or ID')
      .setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction, client) {
  const input = interaction.options.getString('link');
  const messageId = extractMessageId(input);

  if (!messageId) {
    return await interaction.reply({
      content: `Could not extract a valid message ID from the provided input.`,
      ephemeral: true
    });
  }

  const reactRoles = brain.data.react_roles;

  // check if message has reaction role configuration
  if (!reactRoles[messageId]) {
    return await interaction.reply({
      content: `There are no reaction roles configured for message ${messageId}.`,
      ephemeral: true
    });
  }

  const message = reactRoles[messageId];

  // Create a copy of the message array to avoid mutating the original array
  const messageCopy = message.slice();

  // Check if there are any reaction roles for this message ID
  if (messageCopy.length === 0) {
    return await interaction.reply({
      content: `There are no reaction roles configured for message ${messageId}.`,
      ephemeral: true
    });
  }

  let content = `Which reaction role do you want to remove from message ${messageId}?\n`;

  const components = [];

  while (messageCopy.length > 0) {
    const row = new ActionRowBuilder();
    for (let i = 0; i < Math.min(messageCopy.length, 5); i++) {
      const reactionRole = messageCopy[i];
      const button = new ButtonBuilder()
        .setCustomId(`removeReactRole_${messageId}_${reactionRole.reaction}`)
        .setLabel(reactionRole.reaction)
        .setStyle('Primary');
      row.addComponents(button);
    }
    components.push(row);
    messageCopy.splice(0, 5);
  }

  components.push(new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setCustomId(`removeReactRole_${messageId}_cancel`)
      .setLabel('Cancel')
      .setEmoji('🚫')
      .setStyle('Secondary')
  ));

  await interaction.reply({
    content: content,
    components: components,
    ephemeral: true
  });
}


async function handleButtonClick(interaction, messageId, selectedReaction) {
  const reactRoles = brain.data.react_roles;

  // Check if the user clicked the cancel button
  if (selectedReaction === 'cancel') {
    return await interaction.update({
      content: `You have cancelled removing a reaction role from message ${messageId}.`,
      components: []
    });
  }

  // check if message has reaction role configuration
  if (!reactRoles[messageId]) {
    return await interaction.reply({
      content: `There are no reaction roles configured for message ${messageId}.`,
      ephemeral: true
    });
  }

  const message = reactRoles[messageId];

  // Check if selectedReaction exists for this message ID
  const existingReactionIndex = message.findIndex(r => r.reaction === selectedReaction);
  if (existingReactionIndex === -1) {
    return await interaction.reply({
      content: `There is no reaction role configured for reaction ${selectedReaction} and message ${messageId}.`,
      ephemeral: true
    });
  }

  // Remove the reaction role from the message
  message.splice(existingReactionIndex, 1);
  if (message.length === 0) {
    delete reactRoles[messageId];
  }

  await brain.write();
  await resetRoleManager(interaction.client);
  const messageObj = await interaction.channel.messages.fetch(messageId);
  if (messageObj) {
    await messageObj.reactions.cache.get(selectedReaction).remove();
  }

  // offer a new set of buttons to select from
  const newButtons = await getButtons(messageId, message.map(r => r.reaction));
  await interaction.update({
    content: `Reaction role configuration for reaction ${selectedReaction} and message ${messageId} has been removed. Select another reaction role to remove:`,
    components: newButtons
  });
}

async function getButtons(messageId, reactions) {
  const buttons = [];
  for (let i = 0; i < reactions.length; i++) {
    buttons.push(new ButtonBuilder()
      .setCustomId(`removeReactRole_${messageId}_${reactions[i]}`)
      .setLabel(reactions[i])
      .setStyle('Primary'));
  }
  buttons.push(new ButtonBuilder()
    .setCustomId(`removeReactRole_${messageId}_cancel`)
    .setLabel('Cancel')
    .setStyle('Secondary'));

  const chunks = chunkArray(buttons, 5);
  const buttonRows = [];
  for (const chunk of chunks) {
    buttonRows.push(new ActionRowBuilder().addComponents(chunk));
  }
  return buttonRows;
}

function chunkArray(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

export { handleButtonClick };
