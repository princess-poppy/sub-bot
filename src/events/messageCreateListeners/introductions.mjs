const introChannelID = process.env.INTRODUCTIONS_CHANNEL_ID;
const moderatorChannelId = process.env.MODERATOR_CHANNEL_ID;
const moderatorRoleId = process.env.MODERATOR_ROLE_ID;

/**
 * Pings moderators on new introductions
 */
export const introduction = {
  name: 'introduction',
  async execute(message) {
    if (
      message.channel.id === introChannelID && // Message is in the intro channel
      !message.author.bot // Message was not sent by a bot
    ) {
      // Check if the user has the moderator role
      if (message.member.roles.cache.has(moderatorRoleId)) {
        console.log('moderator message received');
        return; // Exit early if the user is a moderator
      }

      // Keywords commonly found in introduction posts
      const introKeywords = ["name", "pronouns", "hobbies", "interests", "dynamic"];

      // Convert message content to lowercase for case-insensitive search
      const messageContent = message.content.toLowerCase();

      // Check if the message contains any of the introduction keywords
      if (introKeywords.some(keyword => messageContent.includes(keyword))) {
        console.log('key message received');
        // Construct the message mentioning the moderators and linking to the introduction post
        const modMessage = `<@&${moderatorRoleId}>, a new introduction post has been made by ${message.author}: [Jump to post](${message.url})`;

        // Send the notification in the moderator channel
        const modChannel = await message.client.channels.fetch(moderatorChannelId);
        if (modChannel) {
          modChannel.send(modMessage);
        }
      } else {
        console.log('no keyword found');
      }
    } else if (message.channel.id === introChannelID)
    {
      console.log('bot message');
    }
  }
}
