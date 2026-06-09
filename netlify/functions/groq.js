/**
 * netlify/functions/groq.js
 *
 * Secure server-side proxy for the Groq API.
 * The GROQ_API_KEY environment variable is set in the Netlify dashboard
 * (or .env locally) and is NEVER exposed to the browser.
 *
 * Endpoint (POST): /.netlify/functions/groq
 * Body: { messages: [...], max_tokens?: number }
 * Response: { text: "..." }  |  { error: "..." }
 */

export const handler = async (event) => {
  // ── Only allow POST ────────────────────────────────────────────────────────
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  // ── CORS – allow same-origin + Netlify preview URLs ───────────────────────
  const allowedOrigins = [
    'https://jatrika.netlify.app',
    'http://localhost:3000',
    'http://localhost:5173',
  ];
  const origin = event.headers.origin || '';
  const corsOrigin = allowedOrigins.includes(origin) ? origin : allowedOrigins[0];

  const corsHeaders = {
    'Access-Control-Allow-Origin': corsOrigin,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: corsHeaders, body: '' };
  }

  // ── Parse request ─────────────────────────────────────────────────────────
  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch {
    return {
      statusCode: 400,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Invalid JSON body' }),
    };
  }

  const { messages, max_tokens = 1000 } = body;

  if (!Array.isArray(messages) || messages.length === 0) {
    return {
      statusCode: 400,
      headers: corsHeaders,
      body: JSON.stringify({ error: '`messages` array is required' }),
    };
  }

  // ── Read API key from environment (never from the client) ─────────────────
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    console.error('[groq proxy] GROQ_API_KEY is not set');
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Server configuration error' }),
    };
  }

  // ── Call Groq API ─────────────────────────────────────────────────────────
  try {
    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // Fast, capable, free-tier friendly
        max_tokens,
        temperature: 0.7,
        messages,
      }),
    });

    if (!groqResponse.ok) {
      const errText = await groqResponse.text();
      console.error('[groq proxy] Groq API error:', errText);
      return {
        statusCode: groqResponse.status,
        headers: corsHeaders,
        body: JSON.stringify({ error: 'Groq API error', detail: errText }),
      };
    }

    const groqData = await groqResponse.json();
    const text = groqData.choices?.[0]?.message?.content?.trim() ?? '';

    return {
      statusCode: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    };
  } catch (err) {
    console.error('[groq proxy] Unexpected error:', err);
    return {
      statusCode: 500,
      headers: corsHeaders,
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};
