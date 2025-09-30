// bot-commons-utils/utils/importModulesInDir.mjs
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

/**
 * Loads all modules in a directory.
 * @param {string} dirPath - The absolute path to the directory.
 * @param {Object} options - Options for loading modules.
 * @param {boolean} options.recursive - Whether to include subdirectories.
 * @returns {AsyncGenerator<Promise<object>>} A generator over the loaded modules.
 */
export async function* importModulesInDir(dirPath, { recursive } = {}) {
  const dirQueue = [pathToFileURL(dirPath)];
  while (dirQueue.length > 0) {
    const dir = dirQueue.pop();
    const entries = await fs.readdir(fileURLToPath(dir), { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isFile() && /\.([mc]?js)$/.test(entry.name)) {
        const fileUrl = new URL(entry.name, dir + '/');
        yield import(fileUrl.href);
      } else if (recursive && entry.isDirectory()) {
        dirQueue.push(new URL(entry.name + '/', dir + '/'));
      }
    }
  }
}

/**
 * Loads modules from common repositories based on a configuration file.
 * @param {string} botRoot - The root directory of the bot.
 * @returns {Promise<{commands: Array, scripts: Array, events: Array}>} A promise that resolves to an object containing arrays of command, script, and event modules.
 */
export async function loadCommonModules(botRoot) {
  const configFilePath = path.resolve(botRoot, 'botCommons.json');
  const config = JSON.parse(await fs.readFile(configFilePath, 'utf-8'));
  const commonModules = { commands: [], scripts: [], events: [], crons: [], env: [] };

  // Process 'imports'
  if (config.imports && Array.isArray(config.imports)) {
    for (const repo of config.imports) {
      const repoConfigPath = path.resolve(botRoot, `node_modules/${repo}/config.json`);
      const repoConfig = JSON.parse(await fs.readFile(repoConfigPath, 'utf-8'));

      // Load commands if they exist
      if (repoConfig.commands && Array.isArray(repoConfig.commands)) {
        for (const commandPath of repoConfig.commands) {
          const commandFilePath = path.resolve(botRoot, 'node_modules', repo, commandPath);
          const commandModule = await import(pathToFileURL(commandFilePath).href);
          commonModules.commands.push(commandModule);
        }
      }

      // Load scripts if they exist
      if (repoConfig.scripts && typeof repoConfig.scripts === 'object') {
        for (const [scriptPath, scriptNames] of Object.entries(repoConfig.scripts)) {
          const scriptFilePath = path.resolve(botRoot, 'node_modules', repo, scriptPath);
          const scriptModule = await import(pathToFileURL(scriptFilePath).href);
          for (const scriptName of scriptNames) {
            if (scriptModule[scriptName]) {
              commonModules.scripts.push({ name: scriptName, module: scriptModule[scriptName] });
            }
          }
        }
      }

      // Load events if they exist in repoConfig
      if (repoConfig.events && Array.isArray(repoConfig.events)) {
        for (const eventPath of repoConfig.events) {
          const eventFilePath = path.resolve(botRoot, 'node_modules', repo, eventPath);
          const eventModule = await import(pathToFileURL(eventFilePath).href);
          commonModules.events.push(eventModule);
        }
      }

      // Load cron jobs if they exist
      if (repoConfig.cron && Array.isArray(repoConfig.cron)) {
        for (const cronPath of repoConfig.cron) {
          const cronFilePath = path.resolve(botRoot, 'node_modules', repo, cronPath);
          const cronModule = await import(pathToFileURL(cronFilePath).href);
          commonModules.crons.push(cronModule);
        }
      }

      // Load environment variables if they exist
      if (Array.isArray(repoConfig.env)) {
        commonModules.env.push(...repoConfig.env);
      }
    }
  }

  // Process 'commands' from the main config
  if (config.commands && Array.isArray(config.commands)) {
    for (const commandPath of config.commands) {
      const commandFilePath = path.resolve(botRoot, 'node_modules', commandPath);
      const commandModule = await import(pathToFileURL(commandFilePath).href);
      commonModules.commands.push(commandModule);
    }
  }

  // Process 'scripts' from the main config
  if (config.scripts && typeof config.scripts === 'object') {
    for (const [scriptPath, scriptNames] of Object.entries(config.scripts)) {
      const scriptFilePath = path.resolve(botRoot, 'node_modules', scriptPath);
      const scriptModule = await import(pathToFileURL(scriptFilePath).href);
      for (const scriptName of scriptNames) {
        if (scriptModule[scriptName]) {
          commonModules.scripts.push({ name: scriptName, module: scriptModule[scriptName] });
        }
      }
    }
  }

  // Process 'events' from the main config
  if (config.events && Array.isArray(config.events)) {
    for (const eventPath of config.events) {
      const eventFilePath = path.resolve(botRoot, 'node_modules', eventPath);
      const eventModule = await import(pathToFileURL(eventFilePath).href);
      commonModules.events.push(eventModule);
    }
  }

  // Process 'cron' from the main config
  if (config.cron && Array.isArray(config.cron)) {
    for (const cronPath of config.cron) {
      const cronFilePath = path.resolve(botRoot, 'node_modules', cronPath);
      const cronModule = await import(pathToFileURL(cronFilePath).href);
      commonModules.crons.push(cronModule);
    }
  }

  return commonModules;
}
