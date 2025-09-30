// src/utils/birthday.mjs
import { ensureBrainKeyExistsPromise } from 'bot-commons-utils/src/utils/brain.mjs';
import { EmbedBuilder } from 'discord.js';
import _ from 'lodash';

const baseTemplates = [
  "Happy birthday to [user]! 🎉",
  "[user], it’s your special day! 🥳",
  "🎂 Make some noise for [user]!",
  "Time to celebrate [user] 🍰",
  "Here’s to you, [user]! 🎈",
  "Presents ready for [user]? 🎁",
  "[user] leveled up today! Congratulations!!",
  "Birthdays = cake. Enjoy, [user]! 🍰",
  "All hail the birthday star: [user]! 🌟",
  "Who’s ready to party for [user]? 🙌",
  "Confetti everywhere for [user] 🎊",
  "[user], you deserve the best day ever!",
  "🎉 [user] deserves a round of applause!",
  "Birthday bonanza in honor of [user]! 🎉",
  "Surprise! It’s [user]’s birthday 🎈",
  "[user], cue the cake and candles! 🕯️",
  "Epic day for [user]! 🚀",
  "Sending birthday hugs to [user] 🤗",
  "Today we celebrate [user] 🎊",
  "[user], let the party begin! 🎉",
  "🎁 Unwrap some fun, [user]!",
  "Wishing joy and laughter to [user]",
  "Sparkle and shine, [user]! ✨",
  "Cheers to another year, [user]! 🥳",
  "Let the fireworks fly for [user]! 🎆",
  "Candles lit, cake ready... Go [user]! 🍰",
  "Today is all about [user] 🎂",
  "[user], may your day be magical! 🧚",
  "[user], you’re the life of the party! 🎉",
  "Sunshine and smiles to [user] ☀️",
  "Blow out those candles, [user]! 🕯️",
  "Get ready to shine, [user]! 🌟",
  "Today the spotlight’s on [user]! 🎬"
];

const gifUrls = [
  'https://c.tenor.com/_RCqpuGKPBIAAAAd/tenor.gif',
  'https://c.tenor.com/42lYMEJ3hR8AAAAd/tenor.gif',
  'https://c.tenor.com/4U0EMvNU1iQAAAAd/tenor.gif',
  'https://c.tenor.com/3F3Uo4COkPQAAAAd/tenor.gif',
  'https://c.tenor.com/3iR2j24pmNYAAAAd/tenor.gif',
  'https://c.tenor.com/5JXxGXlw9nUAAAAd/tenor.gif',
  'https://c.tenor.com/5T9wiJfETUEAAAAd/tenor.gif',
  'https://c.tenor.com/7JnAWw9ZJfYAAAAd/tenor.gif',
  'https://c.tenor.com/8h1Ufc4ogXUAAAAd/tenor.gif',
  'https://c.tenor.com/bBZhHp6Gb8cAAAAd/tenor.gif',
  'https://c.tenor.com/cr-Azss1luIAAAAd/tenor.gif',
  'https://c.tenor.com/cXdh461YNi8AAAAd/tenor.gif',
  'https://c.tenor.com/d1at3TGZR-AAAAAd/tenor.gif',
  'https://c.tenor.com/DC7wiygH1jcAAAAd/tenor.gif',
  'https://c.tenor.com/E6RXVMGA3t0AAAAC/tenor.gif',
  'https://c.tenor.com/eLRmS5wDVMUAAAAd/tenor.gif',
  'https://c.tenor.com/fdun_6FwAnYAAAAd/tenor.gif',
  'https://c.tenor.com/gaCeDdA7L1oAAAAd/tenor.gif',
  'https://c.tenor.com/J4bh8A0jADcAAAAd/tenor.gif',
  'https://c.tenor.com/mdn7YlwZ_1EAAAAd/tenor.gif',
  'https://c.tenor.com/NPXtPj4e61IAAAAd/tenor.gif',
  'https://c.tenor.com/PoslSWLYzqYAAAAd/tenor.gif',
  'https://c.tenor.com/Q4mSPjFfAeYAAAAd/tenor.gif',
  'https://c.tenor.com/qa7wA9nmGxAAAAAd/tenor.gif',
  'https://c.tenor.com/rMuSVPvJNiAAAAAd/tenor.gif',
  'https://c.tenor.com/rUfo0mUDMDIAAAAd/tenor.gif',
  'https://c.tenor.com/S8PVuh9DLzUAAAAd/tenor.gif',
  'https://c.tenor.com/TLHeRrGLMnUAAAAd/tenor.gif',
  'https://c.tenor.com/Vq3GtQ0l70gAAAAd/tenor.gif',
  'https://c.tenor.com/xAJxwoxIc04AAAAd/tenor.gif',
  'https://c.tenor.com/XbP1DZ6PKBsAAAAd/tenor.gif',
  'https://c.tenor.com/YoWnGcFASbEAAAAd/tenor.gif',
  'https://i.giphy.com/4ghO6ZWy7lPz4CVm6y.webp',
  'https://i.giphy.com/g5R9dok94mrIvplmZd.webp',
  'https://i.giphy.com/jxTnOS8Mkv8n6.webp',
  'https://i.giphy.com/PAnC8CHLsLf4HHYsP1.webp',
  'https://i.giphy.com/wGKrkvHxZT6PVpw635.webp',
  'https://i.giphy.com/WO7X7mNjvDYxLmmpZG.webp',
  'https://media.tenor.com/40LdAPSboTsAAAAj/piske-and-usagi.gif',
  'https://media.tenor.com/DdVEeeSPQUMAAAAj/happy-birthday-birthday.gif',
  'https://media.tenor.com/JxMX9Esq5CIAAAAj/happy-birthday-singing.gif',
  'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHU0NHhqd21oZm1xNDhyeTU0OXVndGhjd3UydmYxZWVmdjR3YWxjciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/h8XfOXp1mNbguhSxJb/giphy.gif',
  'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNGV5Nmg2bTJhZjBjdnI1M294a2pyYnJ6b2lwMzN4aTZ4Z2duNXFhbiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/cNTixPR4FC4zNe4fkC/giphy.gif',
  'https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnp6b282aGppYjhzanV2eXNnMjhoZWJkd2ptbjFtamtmajlta2U1aCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/W0rfEyF1UeEda/giphy.gif',
  'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNDZtc2NjZTMxeXFlanVoMnIwOGtnM3psZTJqamo0bHY4aXY1YTlhaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/R5w7lmZWhheXUGMsRL/giphy.gif',
  'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExYnRhemd1dGpvaXg0NWt0ZDhob2pzbDNxdXQ4aTJvYnhraDlkN2hqaCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/tOYq12nXAdY6TG9vS3/giphy.gif',
  'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExYWFzbTE4OXR2a2EzdjVzd2NyYXRobmQ3dTRsbzR3bHo0NnE1ejIzdiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/31VVbt1NFZ2B2Et8hY/giphy.gif',
  'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExcWt4OXU4N25zNHhtc3k2a3RsOGVyNmdmbGx3dnJuZ3VhZjJuMzhtayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/0lV0aTrdrpLfZUyVOE/giphy.gif',
  'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExeDl1NmhhbjFvdTJmZXpydm84am56d250eXM1Z3pmbW42NmRxODJnbCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/bGJhNuweKW8BTX3nbO/giphy.gif',
  'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExM2Y3NXdocGpoNmQyMTBnaWpvdWJtZGtueWRpeXBtdW1ha2ZudTN2ayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/F8bDk1kyrTQs9eJk8W/giphy.gif',
  'https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExYnJodG83bjdwOWF2Y2t6ZHRkNHp0anFjM3kyZjI3NWhmdjEya3VnaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/eDXcHIdARrCv9xjqZ9/giphy.gif',
];

/**
 * Fetch birthdays from brain and return today's entries (shuffled),
 * augmenting each with an `age` (or null if unknown) and a `now` reference.
 */
export async function getTodayBirthdays() {
  const birthdays = await ensureBrainKeyExistsPromise('birthdays');
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  const todayList = Object
    .values(birthdays)
    .filter(e => e.month === month && e.day === day)
    .map(e => ({
      ...e,
      age: Number.isInteger(e.year) ? (now.getFullYear() - e.year) : null,
      now,
    }));

  // randomize order so multiple birthdays look organic
  return _.shuffle(todayList);
}

/**
 * Build and send the birthday alert embed to the configured channel.
 * Expects an `entry` shaped like:
 * { user_id: string, age?: number|null, now?: Date }
 */
export async function sendBirthdayAlert(bot, entry) {
  const channelId = process.env.BIRTHDAY_CHANNEL_ID;
  const channel = bot?.client?.channels?.cache?.get(channelId);

  if (!channel) {
    console.error(`🛑 Birthday channel not found: ${channelId}`);
    return;
  }

  const now = entry.now instanceof Date ? entry.now : new Date();
  const age = typeof entry.age === 'number' ? entry.age
    : (Number.isInteger(entry.year) ? now.getFullYear() - entry.year : null);

  const tmpl = baseTemplates[
    Math.floor(Math.random() * baseTemplates.length)
    ].replace(/\[user\]/g, `<@${entry.user_id}>`);

  const embed = new EmbedBuilder()
    .setTitle('🎂🎉 BIRTHDAY ALERT! 🎉🎂')
    .setDescription(tmpl)
    .setTimestamp(now)
    .setFooter({ text: 'Add your birthday with /birthday_add' });

  if (age !== null) {
    embed.addFields({
      name: '🎈 Age',
      value: `${age} years old today!`
    });
  }

  const selectedGif = gifUrls[Math.floor(Math.random() * gifUrls.length)];
  embed.setImage(selectedGif);

  await channel.send({
    content: `<@${entry.user_id}>`,
    embeds: [embed]
  });
}
