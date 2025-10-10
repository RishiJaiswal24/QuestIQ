import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPEN_ROUTER_API, // must be set in .env.local
    defaultHeaders: {
        'HTTP-Referer': 'http://localhost:3000',
        'X-Title': 'MyNextApp',
    },
});

export async function POST(request) {
    try {
        const body = await request.json();
        const userMessage = body.message; // e.g. "Generate 5 easy MCQs on History"
        const history = body.history || [];

        if (!userMessage) {
            return NextResponse.json(
                { error: 'No message provided' },
                { status: 400 }
            );
        }

        const messages = [
            {
                role: 'system',
                content: `
You are a quiz generator for an app. 
Always respond ONLY with raw JSON (no markdown, no code fences, no explanations). 
Output an array of the number of questions requested by the user, in this exact format:

[
  {
    "id": "topic_difficulty_001",
    "text": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "answer": "Correct Option"
  }
]

Each "id" should be unique. 
Use the topic and difficulty provided by the user to shape the questions.`,
            },
            ...history,
            { role: 'user', content: userMessage },
        ];

        const completion = await openai.chat.completions.create({
            model: 'nvidia/nemotron-nano-9b-v2:free',
            messages,
        });

        const resultText = completion.choices[0].message.content.trim();

        let parsedResult;
        try {
            parsedResult = JSON.parse(resultText);
        } catch {
            console.error('Failed to parse AI response:', resultText);
            return NextResponse.json(
                { error: 'AI returned invalid JSON', raw: resultText },
                { status: 500 }
            );
        }

        return NextResponse.json({ result: parsedResult });
    } catch (error) {
        console.error('AI API Error:', error);
        return NextResponse.json(
            { error: 'Something went wrong.' },
            { status: 500 }
        );
    }
}
 