import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.NVIDIA_API_KEY,
  baseURL: 'https://integrate.api.nvidia.com/v1',
});

// Simple in-memory rate limiter: 10 requests per minute per IP
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;

function getClientIP(req) {
  const forwarded = req.headers.get('x-forwarded-for');
  return forwarded ? forwarded.split(',')[0].trim() : 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }
  if (now > record.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true };
  }
  if (record.count >= RATE_LIMIT_MAX) {
    return { allowed: false, retryAfter: Math.ceil((record.resetAt - now) / 1000) };
  }
  record.count += 1;
  return { allowed: true };
}

function validateMessages(messages) {
  if (!Array.isArray(messages)) return 'messages must be an array';
  if (messages.length === 0) return 'messages cannot be empty';
  if (messages.length > 50) return 'too many messages (max 50)';
  for (const msg of messages) {
    if (!msg || typeof msg !== 'object') return 'each message must be an object';
    if (typeof msg.content !== 'string') return 'message content must be a string';
    if (msg.content.length > 4000) return 'message content too long (max 4000 chars)';
    if (!['user', 'assistant', 'system'].includes(msg.role)) return 'invalid message role';
  }
  return null;
}

export async function POST(req) {
  const ip = getClientIP(req);
  const limit = checkRateLimit(ip);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Rate limit exceeded. Try again in ${limit.retryAfter}s.` },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfter) } }
    );
  }

  if (!process.env.NVIDIA_API_KEY) {
    console.error('NVIDIA_API_KEY is missing in environment');
    return NextResponse.json({ error: 'Server configuration error: API key missing' }, { status: 500 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const validationError = validateMessages(body.messages);
  if (validationError) {
    return NextResponse.json({ error: validationError }, { status: 400 });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "upstage/solar-10.7b-instruct",
      messages: body.messages,
      temperature: 1,
      top_p: 1,
      max_tokens: 1024,
      chat_template_kwargs: { "enable_thinking": true, "clear_thinking": false },
      stream: true
    });

    const stream = new ReadableStream({
      async start(controller) {
        for await (const chunk of completion) {
          const reasoning = chunk.choices[0]?.delta?.reasoning_content || '';
          const content = chunk.choices[0]?.delta?.content || '';
          const text = reasoning + content;
          if (text) {
            controller.enqueue(new TextEncoder().encode(text));
          }
        }
        controller.close();
      }
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
      },
    });
  } catch (error) {
    console.error('Chat API error:', {
      message: error.message,
      status: error.status,
      code: error.code,
      type: error.type,
      body: error.body,
    });
    const status = error.status || 500;
    const message = error.message || 'Internal server error';
    return NextResponse.json({ error: message }, { status });
  }
}
