const newMemberRoleId = process.env.NEW_MEMBER_ROLE_ID;
const generalChatChannelId = process.env.GENERAL_CHAT_ID;

const welcomeMessages = [
  "Everyone give a warm welcome to <@{id}>! 🎉",
  "Say hi to our newest member, <@{id}>! 👋",
  "A wild <@{id}> appeared! \nEveryone send them a welcome message!",
  "Hey <@{id}>, welcome aboard! 🚀 \nY’all know what to do — say hi!",
  "Cheers to <@{id}> for joining us! 🥂 \nLet’s give them a warm welcome!",
  "We’ve been expecting you, <@{id}>... 👀 \nNow someone be the first to say hey!",
  "Yay! <@{id}> just joined the party! 🎊 \nDrop a message and make them feel at home!",
  "Look who just walked in — <@{id}>! Welcome!! 😄 \nSay hi and make their day!",
  "A big welcome to <@{id}>! 🎉 \nLet’s fill the chat with greetings!"
];


export default (() => {
  return {
    name: 'guildMemberUpdate',
    async execute(oldMember, newMember, bot) {
        console.log(oldMember.id + ' guild member update');
        // Check if "new member role" was turned on
        const hadNewMemberRole = oldMember.roles.cache.has(newMemberRoleId);
        const hasNewMemberNow = newMember.roles.cache.has(newMemberRoleId);

        // if user now has the new role, but didn't have it before
        if (!hadNewMemberRole && hasNewMemberNow) {
          console.log(oldMember.id + ' has the new member role and didn\'t before');
          const channel = await newMember.guild.channels.fetch(generalChatChannelId);
          const randomMessage = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
          const welcomeMessage = randomMessage.replace('{id}', newMember.id);
          channel.send(welcomeMessage);
        }
    },
  };
})();
