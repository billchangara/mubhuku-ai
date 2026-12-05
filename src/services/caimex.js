import {
  DEMO_BOOK_TRANSACTIONS,
  DEMO_VOICE_TRANSACTIONS,
  DEMO_ADVICE,
} from "./mockData.js";

const env = (typeof import.meta !== "undefined" && import.meta.env) || {};

const API_KEY = env.VITE_CAIMEX_API_KEY;
const MODEL = env.VITE_CAIMEX_MODEL || "caimex/auto";

const hasKey = Boolean(API_KEY && String(API_KEY).trim().length > 0);

function log(mode, msg) {
  console.log(`[CAIMEX ${mode.toUpperCase()}] ${msg}`);
}

// In dev, Vite proxies /caimex-api/* to https://api.caimex.ai/*
// In prod, /api/caimex-proxy is a Vercel serverless function that forwards
// the request server-side (which bypasses CORS entirely).
function getCAIMEXEndpoint() {
  if (
    typeof import.meta !== "undefined" &&
    import.meta.env &&
    import.meta.env.DEV
  ) {
    return "/caimex-api/v1/chat/completions";
  }
  return "/api/caimex-proxy";
}

async function callCAIMEX(messages, { jsonMode = false } = {}) {
  const endpoint = getCAIMEXEndpoint();

  const body = {
    model: MODEL,
    messages,
    temperature: 0.1,
  };
  if (jsonMode) body.response_format = { type: "json_object" };

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(`CAIMEX HTTP ${res.status}`);
  const data = await res.json();
  return data.choices?.[0]?.message?.content ?? "";
}

export async function extractTransactionsFromImage(base64Image) {
  if (!hasKey) {
    log("mock", "No API key — returning demo book page");
    await new Promise((r) => setTimeout(r, 1800));
    return { transactions: DEMO_BOOK_TRANSACTIONS };
  }

  const prompt = `You are a bookkeeping extraction engine for a Zimbabwean tuckshop.
Extract every transaction from this handwritten exercise book page or receipt.

Return ONLY valid JSON. No explanation. No markdown. No code fences.

Schema:
{
  "transactions": [
    {
      "date": "YYYY-MM-DD or null",
      "item": "string",
      "amount": number,
      "currency": "USD" | "ZiG",
      "type": "sale" | "purchase",
      "status": "paid" | "credit",
      "party": "string or null",
      "raw_text": "the original line as written"
    }
  ]
}

Rules:
- "Tino paid" => status "paid", party "Tino"
- "credit Mai Chipo" => status "credit", party "Mai Chipo"
- If currency unclear, default to USD.
- If date is "12/02" with no year, use 2026.
- Do not invent transactions. Only extract what is visible.`;

  try {
    const raw = await callCAIMEX(
      [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: base64Image } },
          ],
        },
      ],
      { jsonMode: true },
    );
    const parsed = JSON.parse(raw);
    log("live", `extracted ${parsed.transactions?.length ?? 0} transactions`);
    return parsed;
  } catch (err) {
    log("fallback", `Live call failed (${err.message}) — returning mock`);
    return { transactions: DEMO_BOOK_TRANSACTIONS };
  }
}

export async function extractTransactionsFromText(text) {
  if (!hasKey) {
    log("mock", "No API key — returning demo voice transactions");
    await new Promise((r) => setTimeout(r, 1200));
    return { transactions: DEMO_VOICE_TRANSACTIONS };
  }

  const prompt = `Convert this spoken sentence from a Zimbabwean tuckshop owner into ledger entries.
The owner speaks Shona + English mixed.

Sentence: "${text}"

Return ONLY valid JSON. No markdown.

Schema:
{
  "transactions": [
    { "date": "YYYY-MM-DD", "item": "string", "amount": number, "currency": "USD", "type": "sale"|"purchase", "status": "paid"|"credit", "party": null, "raw_text": "string" }
  ]
}

Today is ${new Date().toISOString().slice(0, 10)}.
If currency not stated, use USD. If paid/credit not stated, use "paid".`;

  try {
    const raw = await callCAIMEX([{ role: "user", content: prompt }], {
      jsonMode: true,
    });
    const parsed = JSON.parse(raw);
    log(
      "live",
      `voice extraction: ${parsed.transactions?.length ?? 0} transactions`,
    );
    return parsed;
  } catch (err) {
    log("fallback", `Voice live call failed (${err.message}) — returning mock`);
    return { transactions: DEMO_VOICE_TRANSACTIONS };
  }
}

export async function getFinancialAdvice(transactions) {
  if (!hasKey) {
    log("mock", "No API key — returning demo advice");
    await new Promise((r) => setTimeout(r, 900));
    return { insights: DEMO_ADVICE };
  }

  const prompt = `You are a blunt but kind financial advisor for a Zimbabwean tuckshop owner
who speaks Shona and English. You have her transaction history below.

Give exactly 3 cashflow insights. Max 20 words each. Plain English.
No jargon. Be specific with names and amounts from the data.
One insight must mention a specific debtor and a specific day of the week.

Data:
${JSON.stringify(transactions, null, 2)}

Format: a JSON object with a single "insights" array of 3 strings. No markdown.`;

  try {
    const raw = await callCAIMEX([{ role: "user", content: prompt }], {
      jsonMode: true,
    });
    const parsed = JSON.parse(raw);
    log("live", `advice: ${parsed.insights?.length ?? 0} insights`);
    return parsed;
  } catch (err) {
    log(
      "fallback",
      `Advice live call failed (${err.message}) — returning mock`,
    );
    return { insights: DEMO_ADVICE };
  }
}

export const isMockMode = !hasKey;
