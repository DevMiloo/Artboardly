const { Events } = require("discord.js");
const { ArtBoardConfig, ArtLeaderboard } = require("../dbFunctions.js");
const Log = require("../utils/logger.js");
const logger = new Log("guildDelete");

module.exports = {
	event: Events.GuildDelete,
	type: "on",
	async call(_client, guild) {
		if (!guild.available) return;

		try {
			await ArtBoardConfig.destroy({ where: { server_id: guild.id } });
			await ArtLeaderboard.destroy({ where: { server_id: guild.id } });
			logger.info(`Cleaned up config and leaderboard data for removed guild ${guild.id}`);
		} catch (error) {
			logger.error(`Failed to clean up data for guild ${guild.id}:`, error);
		}
	},
};
