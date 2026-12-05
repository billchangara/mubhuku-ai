// api/caimex-proxy.js
export default async function handler(req, res) {
  // These headers allow your Vercel frontend to call this function
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  // Handle preflight request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const CAIMEX_URL = "https://api.caimex.ai/v1/chat/completions";
  const API_KEY = process.env.VITE_CAIMEX_API_KEY; // Securely read from Vercel env

  if (!API_KEY) {
    return res
      .status(500)
      .json({ error: "CAIMEX API key not configured on Vercel" });
  }

  try {
    const response = await fetch(CAIMEX_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify(req.body),
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    console.error("CAIMEX proxy error:", error);
    return res.status(500).json({ error: "Failed to connect to CAIMEX" });
  }
}
