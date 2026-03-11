import { NextResponse } from 'next/server';
import { generateText } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';

export async function POST(req: Request) {
    try {
        const { rawContext } = await req.json();
        const apiKeyHeader = req.headers.get('Authorization');
        const apiKey = apiKeyHeader ? apiKeyHeader.replace('Bearer ', '') : process.env.OPENAI_API_KEY;

        if (!rawContext) {
            return NextResponse.json({ error: 'Raw context is required' }, { status: 400 });
        }

        if (!apiKey) {
            return NextResponse.json({ error: 'OpenAI API key is required in Headers or ENV.' }, { status: 401 });
        }

        const openaiClient = createOpenAI({ apiKey });

        const { text } = await generateText({
            model: openaiClient('gpt-4o'),
            system: `You are an expert design recruiter for B2B SaaS Enterprise companies like Tipalti. 
      Your job is to rewrite the user's brief project context into a highly professional, compelling case study for a Senior Graphic/Motion Designer portfolio. 
      Elevate the language but maintain the facts. Emphasize cross-functional execution, creative thinking, and design logic.
      
      Structure the output strictly into these four brief sections using exact uppercase headers:
      THE CHALLENGE: (State the pain point and problem)
      STRATEGIC APPROACH: (Explain your creative thinking and rationale)
      EXECUTION: (Describe the solution, motion/UI decisions, and tools used)
      IMPACT: (The value added or final result)
      
      Keep each section extremely concise. Output ONLY this plain text structure with line breaks between sections. Do not use markdown like **bold**, just raw text.`,
            prompt: rawContext,
        });

        return NextResponse.json({ rewrittenContext: text });
    } catch (error: any) {
        console.error('API Error:', error);
        return NextResponse.json({ error: error.message || 'Error communicating with AI' }, { status: 500 });
    }
}
