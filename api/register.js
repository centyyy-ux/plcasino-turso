import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metoda niedozwolona" });
  }
  try {
    const { username, pass } = req.body;
    const createdAt = Math.floor(Date.now() / 1000);
    await db.execute({
      sql: `INSERT INTO users (username, pass, bal, bets, net, max_win, last_claim, global_mult, claim_amount, created_at)
            VALUES (?, ?, 0, 0, 0, 0, 0, 1, 0, ?)`,
      args: [username, pass, createdAt],
    });
    res.status(200).json({ ok: true, username });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
