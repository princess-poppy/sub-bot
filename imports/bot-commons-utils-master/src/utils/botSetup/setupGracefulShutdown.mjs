export function setupGracefulShutdown(bot) {
  const destroy = async (signal) => {
    console.log(`[${signal}] Received. Starting graceful shutdown...`);

    try {
      if (bot.client.roleManager) {
        bot.client.roleManager.teardown();
      }
      bot.client.destroy();

      console.log("Bot shutdown complete. Exiting process.");
      // this *should* kill the node processes
      process.exit(0);
    } catch (err) {
      console.error("Error during shutdown:", err);
      // this *should* kill the node processes
      process.exit(1);
    }

  };
  process.on("SIGINT", () => destroy("SIGINT"));
  process.on("SIGTERM", () => destroy("SIGTERM"));
}
