export default async function handler(req, res) {
  try {
    const { address } = req.query;

    if (!address) {
      return res.status(400).json({ error: "Missing address" });
    }

    const SUBGRAPH_URL =
      "https://api.goldsky.com/api/public/project_cll4kqf7g0p4p01v06z2y9r9x/subgraphs/polymarket-ctf-exchange-polygon/prod/gn";

    const query = `
      query Positions($user: String!) {
        user(id: $user) {
          positions(where: { balance_gt: "0" }) {
            condition {
              id
              resolved
              outcomeSlotCount
            }
          }
        }
      }
    `;

    const resp = await fetch(SUBGRAPH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query,
        variables: { user: address.toLowerCase() }
      })
    });

    const data = await resp.json();
    res.status(200).json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
