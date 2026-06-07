import Anthropic from "@anthropic-ai/sdk";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export type OutreachInput = {
  prospectName: string;
  prospectCompany: string;
  prospectRole: string;
  context: string;
  yourName: string;
  yourCompany: string;
  offer: string;
  cta: string;
  tone: string;
  language: string;
};

export type EmailBlock = { subject: string; body: string };

export type OutreachResult = {
  email: EmailBlock;
  followUps: { day: number; subject: string; body: string }[];
  tips: string[];
};

export type GenerateOutcome = {
  result: OutreachResult;
  usedAI: boolean;
  notice?: string;
};

// ---------------------------------------------------------------------------
// Prompt
// ---------------------------------------------------------------------------
const SYSTEM_PROMPT = `You are a world-class B2B SDR and cold-email copywriter. You write short, sharp, highly personalized cold emails that get replies and book meetings.

Hard rules for every email you write:
- Keep the first email under 110 words. Follow-ups under 70 words.
- Subject lines: 2-5 words, lowercase or sentence case, look like a human typed them. No clickbait, no ALL CAPS, no emojis.
- Open with a specific, personalized line that proves you researched the prospect (use the provided context). Never open with "I hope this email finds you well".
- One clear value proposition tied to a concrete outcome. No buzzwords, no fluff, no "synergy/leverage/circle back".
- Exactly one call to action, phrased as a low-friction question.
- Write at a 6th-grade reading level. Short sentences. No corporate jargon.
- Sound like a real person, not a template. Match the requested tone.
- Never invent fake statistics, fake customer names, or fake case studies.
- The follow-up sequence should add NEW value or a new angle each time, never just "bumping this up".

You will be given details about the prospect, the sender, and the offer. Respond with ONLY a single valid JSON object (no markdown, no code fences, no commentary) in exactly this shape:
{
  "email": { "subject": string, "body": string },
  "followUps": [
    { "day": number, "subject": string, "body": string },
    { "day": number, "subject": string, "body": string }
  ],
  "tips": [string, string, string]
}

- "body" fields are plain text. Use "\\n\\n" between paragraphs and a sign-off with the sender's name.
- Provide exactly two follow-ups (suggested day 3 and day 7).
- "tips" = three short, specific tips to improve the reply rate for THIS prospect.
- Write all email content (subjects, bodies, tips) in the requested language. Keep the JSON keys in English.`;

function buildUserPrompt(input: OutreachInput): string {
  return `Write a cold outreach email + 2-step follow-up sequence.

LANGUAGE: ${input.language}
TONE: ${input.tone}

PROSPECT
- Name: ${input.prospectName || "(unknown — use a friendly generic opener)"}
- Company: ${input.prospectCompany}
- Role/title: ${input.prospectRole || "(unknown)"}
- Research / context / trigger event: ${input.context || "(none provided — keep the opener light)"}

SENDER
- Name: ${input.yourName || "(unknown)"}
- Company: ${input.yourCompany}
- What we offer / value proposition: ${input.offer}
- Desired call to action: ${input.cta || "a quick 15-minute call"}

Return ONLY the JSON object described in your instructions.`;
}

// ---------------------------------------------------------------------------
// Robust JSON extraction (the model is told to return raw JSON, but we never
// trust that 100%).
// ---------------------------------------------------------------------------
function parseJsonLoose(text: string): OutreachResult {
  let t = text.trim();
  // Strip ```json ... ``` fences if present.
  const fence = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) t = fence[1].trim();
  // Grab the outermost { ... }.
  const start = t.indexOf("{");
  const end = t.lastIndexOf("}");
  if (start !== -1 && end !== -1 && end > start) {
    t = t.slice(start, end + 1);
  }
  const data = JSON.parse(t);

  const email: EmailBlock = {
    subject: String(data?.email?.subject ?? "").trim(),
    body: String(data?.email?.body ?? "").trim(),
  };
  if (!email.subject || !email.body) {
    throw new Error("Model response missing email subject/body");
  }

  const followUps = Array.isArray(data?.followUps)
    ? data.followUps.slice(0, 4).map((f: any, i: number) => ({
        day: Number(f?.day) || (i === 0 ? 3 : 7),
        subject: String(f?.subject ?? "").trim(),
        body: String(f?.body ?? "").trim(),
      }))
    : [];

  const tips = Array.isArray(data?.tips)
    ? data.tips.slice(0, 5).map((x: any) => String(x).trim()).filter(Boolean)
    : [];

  return { email, followUps, tips };
}

// ---------------------------------------------------------------------------
// Public entry point. Never throws — falls back to a sample so the demo and
// product always render something useful.
// ---------------------------------------------------------------------------
export async function generateOutreach(input: OutreachInput): Promise<GenerateOutcome> {
  if (!process.env.ANTHROPIC_API_KEY) {
    return {
      result: buildSample(input),
      usedAI: false,
      notice:
        "Showing a ready-made sample. Add your ANTHROPIC_API_KEY (see .env.example) to generate fully AI-written, personalized emails.",
    };
  }

  const model = process.env.ANTHROPIC_MODEL?.trim() || "claude-opus-4-8";

  try {
    const client = new Anthropic();
    const message = await client.messages.create({
      model,
      max_tokens: 4000,
      system: SYSTEM_PROMPT,
      messages: [{ role: "user", content: buildUserPrompt(input) }],
    });

    const text = message.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("");

    const result = parseJsonLoose(text);
    return { result, usedAI: true };
  } catch (err) {
    console.error("[generateOutreach] AI call failed, using sample:", err);
    return {
      result: buildSample(input),
      usedAI: false,
      notice:
        "We couldn't reach the AI just now, so here's a sample. Check your ANTHROPIC_API_KEY and try again.",
    };
  }
}

// ---------------------------------------------------------------------------
// Deterministic fallback so the app is fully runnable without an API key.
// ---------------------------------------------------------------------------
export function buildSample(input: OutreachInput): OutreachResult {
  const isRu = /^ru|рус/i.test(input.language);
  const name = input.prospectName || (isRu ? "там" : "there");
  const company = input.prospectCompany || (isRu ? "вашей компании" : "your company");
  const sender = input.yourName || "Alex";
  const senderCo = input.yourCompany || "ReplyForge";
  const offer = input.offer || (isRu ? "инструмент, который помогает командам продаж" : "a tool that helps sales teams");
  const cta = input.cta || (isRu ? "15-минутный звонок на этой неделе" : "a quick 15-minute call this week");
  const ctx = input.context;

  if (isRu) {
    const opener = ctx
      ? `Заметил, что ${company} ${ctx.toLowerCase()} — поздравляю.`
      : `Слежу за тем, что делает ${company}.`;
    return {
      email: {
        subject: "быстрый вопрос",
        body: `Привет, ${name}!\n\n${opener}\n\nМы в ${senderCo} даём ${offer}. Обычно это поднимает количество ответов на холодные письма в 2–3 раза.\n\nОткрыты для ${cta}?\n\n${sender}`,
      },
      followUps: [
        {
          day: 3,
          subject: "одна идея",
          body: `Привет, ${name}!\n\nПодумал про ${company}: одна небольшая правка в первой строке письма обычно поднимает ответы на 20–30%. Могу показать на ваших примерах.\n\nИнтересно?\n\n${sender}`,
        },
        {
          day: 7,
          subject: "закрываю тему",
          body: `${name}, не хочу быть навязчивым.\n\nЕсли тема холодного аутрича сейчас не в приоритете — без проблем, напишите, и я не буду беспокоить. Если актуально — скажу пару конкретных вещей за 15 минут.\n\n${sender}`,
        },
      ],
      tips: [
        "Добавьте конкретный триггер (раунд, найм, запуск) в первую строку — это резко поднимает ответы.",
        "Тестируйте 2–3 темы письма на каждую кампанию и оставляйте лучшую.",
        "Пишите так, будто пишете одному человеку, а не в рассылку.",
      ],
    };
  }

  const opener = ctx
    ? `Saw that ${company} ${ctx.toLowerCase()} — congrats on that.`
    : `Been following what ${company} is building.`;
  return {
    email: {
      subject: "quick question",
      body: `Hi ${name},\n\n${opener}\n\nAt ${senderCo} we give teams ${offer}. For companies like yours that usually means 2-3x more replies on cold email without adding headcount.\n\nWorth ${cta}?\n\n${sender}`,
    },
    followUps: [
      {
        day: 3,
        subject: "one idea",
        body: `Hi ${name},\n\nOne quick idea for ${company}: tightening the first line of your outbound emails tends to lift replies 20-30%. Happy to show you on a couple of your own examples.\n\nOpen to it?\n\n${sender}`,
      },
      {
        day: 7,
        subject: "closing the loop",
        body: `${name}, I don't want to crowd your inbox.\n\nIf outbound isn't a priority right now, just say the word and I'll stop reaching out. If it is, I can share two specific things in 15 minutes.\n\n${sender}`,
      },
    ],
    tips: [
      "Lead with a specific trigger (funding, hiring, launch) in line one — it lifts reply rates the most.",
      "Test 2-3 subject lines per campaign and keep the winner.",
      "Write to one person, not a list — it should never feel like a blast.",
    ],
  };
}
