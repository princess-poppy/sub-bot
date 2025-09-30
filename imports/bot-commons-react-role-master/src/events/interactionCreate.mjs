// src/events/interactionCreate.mjs
import {handleButtonClick} from '../commands/removeReactRoleFromMessage.mjs';

const interactionCreate = {
  name: 'interactionCreate',
  async execute(interaction) {
    if (interaction.isButton()) {
      const [action, messageId, selectedReaction] = interaction.customId.split('_');

      if (action === 'removeReactRole') {
        await handleButtonClick(interaction, messageId, selectedReaction);
      }
    }
  },
};

export default interactionCreate;
