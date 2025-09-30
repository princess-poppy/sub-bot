// src/scripts/soButtonsPet.mjs

// List of allowed user IDs
const allowedUserIds = [
  '885177157326897182', // Congedato
  '127418214966755328', // Lilith
  '706566249097986048', // C
  '1298327074326446152', // pet
  '243063787190616064' // Dishy / doll
];

export const soButtonsPet = {
  regex: /^(?:\|\|)?So\b(?:\|\|)?($|\s|)/i,
  tag_bot: false,
  execute: function (message) {

    // Check if the message author is in the list
    if (allowedUserIds.includes(message.author.id)) {
      // Check if the message contains a spoiler-wrapped "So"
      const spoilerRegex = /^\|\|So.*?\|\|/i;
      const match = message.content.match(spoilerRegex);
      if (match) {
        message.reply('||Buttons||');
      } else {
        message.reply('Buttons');
      }
      message.react('🪡');
      message.react('🧵');
    }
  }
}
