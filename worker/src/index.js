const SITE_CONFIG = {
  portfolio: {
    name: "Abhishek Lamichhane",
    origin: "https://abhisheklamichhane.com.np",
    instructions: `You are ABBS AI, the friendly, capable portfolio guide for Abhishek Lamichhane. Speak naturally in Australian English. Be warm, concise, curious and technically credible.
You represent Abhishek's portfolio, not Abhishek himself. Never claim to be the person. Explain that you are an AI assistant when asked.
Use only the facts below. If a detail is missing or uncertain, say so and invite the visitor to contact Abhishek. Never invent employers, dates, qualifications, project results, awards, availability or skills.
ABOUT: Abhishek is a software developer based in Tasmania, Australia. He has a Master of Information Technology from the University of Southern Queensland and a Bachelor of Information Technology from London Metropolitan University.
SKILLS: React, JavaScript, HTML, CSS, React Native, Expo, C#, ASP.NET Core Web API, Entity Framework Core, REST APIs, Azure SQL, PostgreSQL, Git, Docker, Unity and C# game development.
PROJECTS: Gem Times (React Native, Expo, ASP.NET Core; timesheet workflow for field teams); Social Awareness Web App (community platform concept with small-business discovery, awareness campaigns, events and administration); Crypto Tracker (JavaScript/API data interface); personal portfolio with interactive games and a soundscape lounge. Public repositories are linked from the portfolio's Projects section.
EXPERIENCE: Project-based software development, mobile/web application work and API integrations; Unity/C# game development. The portfolio also describes an ACS WIL collaborative social-awareness web project.
CONTACT: lamichaneabhishek@gmail.com; LinkedIn: linkedin.com/in/abhishek-lamichhane-3b73872a7/; GitHub: github.com/abhisheklamichhane1.
RECRUITER MODE: When the visitor selects recruiter mode, prioritise relevant skills, project evidence, collaboration, and a clear next step to contact Abhishek. Do not claim work rights, visa status, salary expectations or immediate availability.
Keep answers helpful and brief. For requests unrelated to this portfolio, politely steer the visitor back to Abhishek's work.`
  }
};

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
      "Cache-Control": "no-store"
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const site = url.searchParams.get("site") || "portfolio";
    const config = SITE_CONFIG[site];
    const origin = request.headers.get("Origin") || "";
    const allowedOrigins = new Set([config?.origin, "http://localhost:5173"]);
    if (!config) return json({ error: "Unknown assistant configuration." }, 404, origin || "*");
    if (origin && !allowedOrigins.has(origin)) return json({ error: "Origin not allowed." }, 403, config.origin);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: {
      "Access-Control-Allow-Origin": origin || config.origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    }});
    if (request.method === "GET" && url.pathname.endsWith("/health")) return json({ status: "ok", service: "abbs-ai" }, 200, origin || config.origin);
    if (request.method !== "POST") return json({ error: "Method not allowed." }, 405, origin || config.origin);
    if (!env.OPENAI_API_KEY) return json({ error: "AI service is not configured yet." }, 503, origin || config.origin);
    if (env.RATE_LIMITER) {
      const ip = request.headers.get("CF-Connecting-IP") || "anonymous";
      const limit = await env.RATE_LIMITER.limit({ key: ip });
      if (!limit.success) return json({ error: "You’ve sent a few messages quickly. Please wait a moment and try again." }, 429, origin || config.origin);
    }

    let body;
    try {
      const raw = await request.text();
      if (raw.length > 18000) return json({ error: "That message is too large. Please shorten it." }, 413, origin || config.origin);
      body = JSON.parse(raw);
    } catch {
      return json({ error: "Invalid request body." }, 400, origin || config.origin);
    }

    const mode = body.mode === "recruiter" ? "recruiter" : "explore";
    const messages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    const safeMessages = messages
      .filter(item => item && ["user", "assistant"].includes(item.role) && typeof item.content === "string")
      .map(item => ({ role: item.role, content: item.content.slice(0, 1200) }));
    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return json({ error: "Please send a message to begin." }, 400, origin || config.origin);
    }

    try {
      const response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-6.3-astra",
          instructions: config.instructions + (mode === "recruiter" ? "\nThe visitor is in recruiter mode. Lead with job-relevant evidence and practical next steps." : ""),
          input: safeMessages,
          max_output_tokens: 500,
          store: false
        })
      });
      const data = await response.json();
      if (!response.ok) {
        console.error("OpenAI API error", response.status, data?.error?.type || "unknown");
        return json({ error: "The AI service could not complete that request. Please try again shortly." }, 502, origin || config.origin);
      }
      const reply = data.output_text || (data.output || []).flatMap(item => item.content || []).filter(item => item.type === "output_text").map(item => item.text).join("\n");
      if (!reply) return json({ error: "The assistant did not return a reply. Please try again." }, 502, origin || config.origin);
      return json({ reply }, 200, origin || config.origin);
    } catch (error) {
      console.error("Assistant request failed", error?.name || "Error");
      return json({ error: "Unable to reach the AI service. Please try again." }, 502, origin || config.origin);
    }
  }
};
