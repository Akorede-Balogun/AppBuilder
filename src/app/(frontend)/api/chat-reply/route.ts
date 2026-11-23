import "server-only";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  role: ChatRole;
  content: string;
};

const MAX_MESSAGES = 20;
const MAX_MESSAGE_LENGTH = 2_000;

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const message = value as Record<string, unknown>;
  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string" &&
    message.content.trim().length > 0 &&
    message.content.length <= MAX_MESSAGE_LENGTH
  );
}

function responseText(value: unknown): string | null {
  if (!value || typeof value !== "object") return null;
  const response = value as {
    output_text?: unknown;
    output?: Array<{ content?: Array<{ type?: string; text?: unknown }> }>;
  };

  if (typeof response.output_text === "string" && response.output_text.trim()) {
    return response.output_text.trim();
  }

  for (const item of response.output ?? []) {
    for (const content of item.content ?? []) {
      if (content.type === "output_text" && typeof content.text === "string" && content.text.trim()) {
        return content.text.trim();
      }
    }
  }

  return null;
}

function fallbackReply(contactName: string, messages: ChatMessage[]): string {
  const latestMessage = [...messages]
    .reverse()
    .find((message) => message.role === "user")
    ?.content.toLowerCase() ?? "";

  if (/\b(pray|prayer|praying)\b/.test(latestMessage)) {
    return "Absolutely—we’ll be praying with you. You’re not alone, and we’re grateful you reached out.";
  }
  if (/\b(hello|hi|hey|good morning|good evening)\b/.test(latestMessage)) {
    return `Hey! It’s great to hear from you. Thanks for reaching out to ${contactName}—how can we support you today?`;
  }
  if (/\b(thank|thanks|appreciate)\b/.test(latestMessage)) {
    return "You’re very welcome! We’re always glad to connect. God bless you!";
  }
  if (latestMessage.includes("?")) {
    return `Thanks for your question. ${contactName} has received your message, and we’ll be glad to help with more details soon.`;
  }

  return `Thanks for reaching out to ${contactName}! We received your message and appreciate you connecting with us. God bless!`;
}

export async function POST(request: Request) {
  const apiKey = process.env.APP_OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: { code: "AI_NOT_CONFIGURED", message: "AI replies are not configured yet." } },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: { code: "INVALID_JSON", message: "The request body must be valid JSON." } },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return Response.json(
      { error: { code: "INVALID_REQUEST", message: "A conversation is required." } },
      { status: 400 },
    );
  }

  const submitted = body as Record<string, unknown>;
  const contactName =
    typeof submitted.contactName === "string"
      ? submitted.contactName.trim().slice(0, 80)
      : "";
  const messages = Array.isArray(submitted.messages) ? submitted.messages : [];

  if (!contactName || messages.length === 0 || messages.length > MAX_MESSAGES || !messages.every(isChatMessage)) {
    return Response.json(
      {
        error: {
          code: "INVALID_CONVERSATION",
          message: `Send between 1 and ${MAX_MESSAGES} valid messages.`,
        },
      },
      { status: 400 },
    );
  }

  try {
    const requestBody = JSON.stringify({
      model: "gpt-4.1-mini",
      max_output_tokens: 220,
      input: [
        {
          role: "system",
          content:
            `You write automatic chat replies for ${contactName} in FaithStream, a Christian community app. ` +
            "Reply naturally to the latest message in 1–3 warm, conversational sentences. Match the context and never claim to have completed real-world actions. " +
            "Be respectful across denominations. Do not present yourself as a pastor, therapist, or authority. For crisis, abuse, self-harm, or medical emergencies, encourage immediate local professional or emergency support.",
        },
        ...messages,
      ],
    });
    let openAIResponse: Response | null = null;

    for (let attempt = 0; attempt < 2; attempt += 1) {
      openAIResponse = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: requestBody,
        signal: AbortSignal.timeout(20_000),
      });

      if (openAIResponse.ok || openAIResponse.status < 500 || attempt === 1) break;
      await new Promise((resolve) => setTimeout(resolve, 400));
    }

    if (!openAIResponse?.ok) {
      const providerErrors: Record<number, { code: string; message: string }> = {
        400: {
          code: "AI_REQUEST_REJECTED",
          message: "OpenAI could not process this conversation. Please try a shorter message.",
        },
        401: {
          code: "AI_AUTH_FAILED",
          message: "The configured OpenAI API key could not be authorized.",
        },
        403: {
          code: "AI_AUTH_FAILED",
          message: "The configured OpenAI API key does not have access to this model.",
        },
        404: {
          code: "AI_MODEL_UNAVAILABLE",
          message: "The configured OpenAI model is not available.",
        },
        429: {
          code: "AI_LIMIT_REACHED",
          message: "The OpenAI account has reached its current rate or usage limit.",
        },
      };
      const error = providerErrors[openAIResponse?.status ?? 0] ?? {
        code: "AI_UNAVAILABLE",
        message: "The AI reply service is temporarily unavailable.",
      };
      console.error("OpenAI reply request failed", { status: openAIResponse?.status });

      if ((openAIResponse?.status ?? 500) >= 500 || openAIResponse?.status === 429) {
        return Response.json({
          reply: fallbackReply(contactName, messages),
          fallback: true,
        });
      }

      return Response.json(
        { error },
        { status: 502 },
      );
    }

    const reply = responseText(await openAIResponse.json());
    if (!reply) {
      return Response.json(
        { error: { code: "EMPTY_AI_REPLY", message: "The AI did not return a reply." } },
        { status: 502 },
      );
    }

    return Response.json({ reply });
  } catch {
    return Response.json({
      reply: fallbackReply(contactName, messages),
      fallback: true,
    });
  }
}
