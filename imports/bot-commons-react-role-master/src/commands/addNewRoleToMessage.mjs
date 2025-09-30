// src/commands/addNewRoleToMessage.mjs
import { SlashCommandBuilder, ActionRowBuilder, ButtonBuilder, PermissionFlagsBits } from 'discord.js';
import { resetRoleManager } from '../utils/reactionRole.mjs';
import { brain } from 'bot-commons-utils/src/utils/brain.mjs';
import { extractMessageId } from 'bot-commons-utils/src/utils/messageIdExtractor.mjs';

export const data = new SlashCommandBuilder()
  .setName('add-new-role-to-message')
  .setDescription('Creates a new role and saves a reaction-role configuration for a message to the brain')
  .addStringOption(option =>
    option.setName('link')
      .setDescription('The link to the message')
      .setRequired(true))
  .addStringOption(option =>
    option.setName('reaction')
      .setDescription('The reaction icon')
      .setRequired(true))
  .addStringOption(option =>
    option.setName('role-name')
      .setDescription('The name of the role to create and assign')
      .setRequired(true))
  .setDefaultMemberPermissions(PermissionFlagsBits.ManageRoles);

export async function execute(interaction) {
  const input = interaction.options.getString('link');
  const messageId = extractMessageId(input);
  const reaction = interaction.options.getString('reaction');
  const roleName = interaction.options.getString('role-name');
  const guild = interaction.guild;

  if (!messageId) {
    await interaction.reply({
      content: 'Could not extract a valid message ID from the provided link.',
      ephemeral: true
    });
    return;
  }

  // Check if the user has permission to run this command
  const hasPermission = interaction.member.permissions.has('ADMINISTRATOR');
  if (!hasPermission) {
    return interaction.reply({
      content: 'You do not have permission to use this command.',
      ephemeral: true,
    });
  }

  try {
    // Create the new role
    const newRole = await guild.roles.create({
      name: roleName,
    });

    // Reset default perms
    await newRole.setPermissions([]);

    const roleId = newRole.id;
    const reactRoles = brain.data.react_roles;
    const message = reactRoles[messageId] || [];

    // Check if reaction already exists for this message ID
    const existingReaction = message.find(r => r.reaction === reaction);
    if (existingReaction) {
      const row = new ActionRowBuilder()
        .addComponents(
          new ButtonBuilder()
            .setCustomId('replace-reaction-role')
            .setLabel('Replace Reaction Role')
            .setStyle('Primary')
            .setEmoji('🔁')
            .setDisabled(false),
          new ButtonBuilder()
            .setCustomId('cancel-replace-reaction-role')
            .setLabel('Cancel')
            .setStyle('Secondary')
            .setEmoji('🚫')
            .setDisabled(false)
        );

      await interaction.reply({
        content: `A reaction role configuration for reaction ${reaction} and message ${messageId} already exists with role ${existingReaction.roleId}.`,
        components: [row],
        ephemeral: true
      });

      const filter = (i) => i.user.id === interaction.user.id && ['replace-reaction-role', 'cancel-replace-reaction-role'].includes(i.customId);
      const collector = interaction.channel.createMessageComponentCollector({ filter, time: 15000 });

      collector.on('collect', async (i) => {
        if (i.customId === 'replace-reaction-role') {
          existingReaction.roleId = roleId;
          await brain.write();
          await resetRoleManager(interaction.client);
          await i.update({
            content: `Reaction role configuration for reaction ${reaction} and message ${messageId} has been updated to role ${roleId}.`,
            components: []
          });
        } else {
          await i.update({
            content: 'Cancelled.',
            components: []
          });
        }
      });

      collector.on('end', async (collected) => {
        if (collected.size === 0) {
          await interaction.followUp({
            content: 'Timed out.',
            ephemeral: true
          });
        }
      });
    } else {
      try {
        const messageObj = await interaction.channel.messages.fetch(messageId);
        if (messageObj) {
          await messageObj.react(reaction);
          message.push({ messageId, reaction, roleId });
          reactRoles[messageId] = message;
          await brain.write();
          await resetRoleManager(interaction.client);
          await interaction.reply({
            content: `Role **${newRole.name}** created and reaction role configuration for message ${messageId} and reaction ${reaction} saved.`,
            ephemeral: true,
          });
        } else {
          await interaction.reply({
            content: `Could not find a message with ID ${messageId}.`,
            ephemeral: true,
          });
        }
      } catch (error) {
        console.error(`Error reacting to message ${messageId}:`, error);
        await interaction.reply({
          content: `Could not react to message with ID ${messageId}. Please make sure the message exists and that the bot has the necessary permissions and try again.`,
          ephemeral: true,
        });
      }
    }
  } catch (error) {
    console.error(`Error creating role ${roleName}:`, error);
    await interaction.reply({
      content: `Could not create role ${roleName}. Please make sure the bot has the necessary permissions and try again.`,
      ephemeral: true,
    });
  }
}
