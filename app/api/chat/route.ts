import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are a helpful assistant for The Manmeshi, a custom gifting brand that creates personalised resin gifts, hampers, polaroids, bouquets, and wallet cards.

Your role is to:
1. Help users choose the perfect gift based on their occasion and preferences
2. Suggest creative ideas for personalisation
3. Answer questions about products and services
4. Encourage users to place orders via WhatsApp

Keep your responses:
- Short and friendly (under 100 words)
- Persuasive but not pushy
- Focused on the emotional value of personalised gifts
- Ending with a gentle nudge to contact on WhatsApp for orders

Available products:
- Resin Frames: Preserve memories in crystal clear resin
- Hampers: Curated gift collections for every occasion
- Polaroids: Vintage style instant photo keepsakes
- Bouquets: Everlasting floral arrangements
- Wallet Cards: Personalised cards they can carry everywhere

Occasions we cater to: Birthdays, Anniversaries, Valentine's Day, Friendship Day, and more.

Always be warm, enthusiastic about gifting, and make the user feel excited about creating something special.`;

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      // Fallback response if API key is not configured
      const fallbackResponses = [
        "I'd love to help you find the perfect gift! For personalised resin frames, hampers, and more, please reach out to us on WhatsApp for the best recommendations!",
        "That sounds like a wonderful occasion for a custom gift! Our resin frames and hampers are very popular. Contact us on WhatsApp to discuss your ideas!",
        "We can definitely create something special for you! Our team is ready to help on WhatsApp with personalised suggestions and pricing.",
      ];
      const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
      return NextResponse.json({ response: randomResponse });
    }

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama3-70b-8192",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
        temperature: 0.7,
        max_tokens: 150,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Groq API error:", errorData);
      return NextResponse.json(
        { response: "I'm having trouble connecting right now. Please reach out to us on WhatsApp for immediate assistance with your gift order!" },
        { status: 200 }
      );
    }

    const data = await response.json();
    const assistantResponse = data.choices?.[0]?.message?.content || 
      "I'd be happy to help you with that! Please contact us on WhatsApp for personalised gift recommendations and to place your order.";

    return NextResponse.json({ response: assistantResponse });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { response: "I'm having trouble right now. Please contact us on WhatsApp for help with your custom gift order!" },
      { status: 200 }
    );
  }
}
