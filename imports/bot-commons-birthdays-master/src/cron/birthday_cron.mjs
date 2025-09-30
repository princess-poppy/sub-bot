// src/cron/birthday_cron.mjs
import { getTodayBirthdays, sendBirthdayAlert } from '../utils/birthday.mjs';

export default {
  // runs every day at 8 AM server time
  schedule: '0 8 * * *',
  task: async function(bot) {
    console.log('')
    const todayList = await getTodayBirthdays();
    if (!todayList || todayList.length === 0) {
      console.log("No birthdays today.");
      return;
    }

    for (const entry of todayList) {
      console.log("Birthday Today!");
      await sendBirthdayAlert(bot, entry);
    }
  }
};
