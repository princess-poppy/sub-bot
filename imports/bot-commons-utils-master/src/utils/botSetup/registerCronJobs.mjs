// bot-commons-utils/utils/botSetup/registerCronJobs.mjs
import {importModulesInDir, loadCommonModules} from '../importModulesInDir.mjs';
import path from 'node:path';
import cron from 'node-cron';

export async function registerCronJobs(bot, folder='src/cron') {
  // Load direct cron jobs from the bot folder
  for await (const cronJob of importModulesInDir(path.resolve(bot.botRoot, folder))) {
    // Schedule the cron job
    cron.schedule(cronJob.default.schedule, () => cronJob.default.task(bot));
  }

  // Load shared/common cron jobs from bot-commons
  const commonModules = await loadCommonModules(bot.botRoot);
  for (const cronJob of commonModules.crons) {
    cron.schedule(cronJob.default.schedule, () => cronJob.default.task(bot));
  }
}
