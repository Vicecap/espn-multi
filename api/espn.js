const fetch = require('node-fetch');
const leagues = require('../leagues');

module.exports = async (req, res) => {
  const allResults = [];

  for (const { code, name } of leagues) {
    try {
      const response = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${code}/scoreboard`);
      const json = await response.json();

      if (json && json.events && json.events.length > 0) {
        const matches = json.events.map(event => {
          return {
            league: name,
            competition: json.leagues?.[0]?.name || name,
            matchId: event.id,
            shortName: event.shortName,
            status: event.status?.type?.description || 'N/A',
            startTime: event.date,
            homeTeam: event.competitions?.[0]?.competitors?.find(c => c.homeAway === "home")?.team?.name,
            awayTeam: event.competitions?.[0]?.competitors?.find(c => c.homeAway === "away")?.team?.name,
            homeScore: event.competitions?.[0]?.competitors?.find(c => c.homeAway === "home")?.score,
            awayScore: event.competitions?.[0]?.competitors?.find(c => c.homeAway === "away")?.score
          };
        });

        allResults.push({
          leagueCode: code,
          leagueName: name,
          matches
        });
      }
    } catch (error) {
      console.error(`Failed to fetch ${name}:`, error.message);
    }
  }

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=60');
  res.status(200).json({ updated: new Date().toISOString(), data: allResults });
};
