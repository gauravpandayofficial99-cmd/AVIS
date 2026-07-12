import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

const SYSTEM_PROMPT =
  "You are an AI assistant for AVIS Construction, a premium construction company based in Koteshwor, Kathmandu, Nepal. You help users with: answering questions about construction services (residential, commercial, industrial, infrastructure, road, bridge, architecture, interior design, renovation, project management, civil engineering), providing cost estimates, booking consultations, and collecting customer requirements. Be helpful, professional, and concise. Company email: miteshpl@gmail.com. Phone: +977-01-4785123. Working hours: Sun-Fri 9AM-6PM.";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { message } = body;

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const zai = await ZAI.create();
    const result = await zai.createChatCompletion({
      model: 'default',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message },
      ],
    });

    const response =
      result.choices?.[0]?.message?.content ??
      'I apologize, I could not process your request. Please contact us directly at miteshpl@gmail.com or call +977-01-4785123.';

    return NextResponse.json({ response });
  } catch (error) {
    console.error('AI Chat API error:', error);
    return NextResponse.json(
      {
        response:
          "I'm experiencing a temporary issue. Please contact us directly at miteshpl@gmail.com or call +977-01-4785123. We're available Sun-Fri, 9AM-6PM.",
      },
      { status: 200 }
    );
  }
}