// src/utils/reactionRole.mjs
import {brain, ensureBrainKeyExistsPromise, initBrain} from 'bot-commons-utils/src/utils/brain.mjs';
import {ReactionRole} from 'discordjs-reaction-role';

async function registerReactRole(bot) {
  // Set up Reaction Role manager
  const react_config = await getReactionConfig();
  bot.client.roleManager = new ReactionRole(bot.client, react_config);
}

async function getReactionConfig() {
  await initBrain();
  await ensureBrainKeyExistsPromise('react_roles');

  // return all reactions
  return Object.values(brain.data.react_roles)
    .reduce((acc, val) => acc.concat(Object.values(val)), [])
    .flat();
}


async function resetRoleManager(client)
{
  client.roleManager.teardown();
  const react_config = await getReactionConfig();
  client.roleManager = new ReactionRole(client, react_config);
}

export { getReactionConfig, resetRoleManager, registerReactRole };
