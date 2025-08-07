export default async function handler(req, res) {
  const leagues = [
    "eng.1", "esp.1", "ita.1", "ger.1", "fra.1", "ned.1", "por.1", "sco.1",
    "usa.1", "mex.1", "bra.1", "arg.1",
    "ksa.1", "saf.1", "egy.1", "nga.1", "alg.1", "mar.1", "tun.1",
    "uefa.champions", "uefa.europa", "uefa.europa.2", "uefa.super",
    "fifa.world", "fifa.u20",
    "concacaf.gold", "concacaf.champions",
    "conmebol.libertadores", "conmebol.sudamericana",
    "caf.champions",
    "afc.champions", "afc.cup",
    "aus.1", "jpn.1", "chn.1",
    "nor.1", "swe.1", "den.1", "bel.1", "aut.1", "sui.1",
    "rou.1", "gre.1", "pol.1", "tur.1", "rus.1",
    "fin.1", "cze.1", "hun.1", "ukr.1", "zim.1"
  ];

  const fetchMatches = async (leagueCode) => {
    const url = `https://site.api.espn.com/apis/site/v2/sports/soccer/${leagueCode}/scoreboard`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      return data.events || [];
    } catch (err) {
      console.error(`Error fetching ${leagueCode}:`, err);
      return [];
    }
  };

  const allMatches = await Promise.all(leagues.map(fetchMatches));
  const flattened = allMatches.flat();

  res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate");
  res.status(200).json({ success: true, matches: flattened });
}
