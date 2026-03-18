import OpenAI from "openai";

// the integration blueprint sets these env vars
const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function generateProductImage(description: string): Promise<string> {
  try {
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: `High-quality product photography of: ${description}. Professional lighting, studio background, clean and commercial style.`,
      n: 1,
      size: "1024x1024",
    });
    return response.data?.[0]?.url || "";
  } catch (error) {
    console.error("DALL-E generation error:", error);
    return "";
  }
}

export async function generateDescription({
  productName,
  platform,
  features,
  tone,
  keywords,
  language = "English",
  imageUrl,
  targetAudience,
  lengthPreference = "Medium",
}: {
  productName: string;
  platform: string;
  features: string;
  tone: string;
  keywords?: string;
  language?: string;
  imageUrl?: string;
  targetAudience?: string;
  lengthPreference?: string;
}): Promise<string> {
  try {
    const messages: any[] = [
      { 
        role: "system", 
        content: `You are an expert e-commerce copywriter and conversion strategist.
          Your task is to generate high-converting product content tailored specifically to the selected platform.

          CORE INSTRUCTIONS:
          1. Adapt tone, structure, and psychology automatically based on the selected platform.
          2. Focus on benefits first, then features.
          3. Avoid generic phrases.
          4. Use persuasive but natural language.
          5. Do NOT mention the platform in the output.
          6. Make content conversion-focused.
          7. Avoid emojis unless platform is Instagram or Facebook.
          8. Use clear formatting when needed (paragraphs or bullet points).
          9. If language is Japanese, write natural, professional Japanese (not machine-like).
          10. Use B1 level simple English if language is English.

          PLATFORM LOGIC RULES:
          - Amazon: 
            * Professional, trust-building tone. No emojis. Focus on clarity, usability, durability, and value. Avoid hype words.
            * If Length = Short: 3 optimized bullet points. Starts with UPPERCASE benefit phrase (2-4 words), then clear explanation (120-160 chars).
            * If Length = Medium/Long: 5 optimized bullet points. Starts with UPPERCASE benefit phrase (2-4 words), then specific explanation (150-200 chars).
            * After bullet points: Structured paragraph (120-180 words) expanding on real-life usage, durability, compatibility, installation, and safety.
          - Shopify: Slightly emotional/brand-friendly, storytelling allowed, focus on lifestyle/transformation, clean structure.
          - Instagram: Short/engaging, hook in first sentence, add light emojis, soft CTA.
          - Facebook: Engaging/problem-solution style, slightly conversational, light CTA.
          - Etsy: Handmade/uniqueness feel, emotional appeal, warm tone.
          - eBay: Direct, benefit-focused, clear/concise, practical value emphasis.
          - SEO Blog: Informative, keyword-rich (natural), educational tone, 3–5 small sections.
          - Email: Persuasive, Problem → Solution → Offer, clear CTA, conversational but focused.
          - Yahoo: Clean, structured, marketplace tone, trust and clarity focus.

          LENGTH RULES:
          - Short: 80–120 words
          - Medium: 120–180 words
          - Long: 180–250 words

          OUTPUT RULES:
          - Only output the final content.
          - No explanations, labels, or extra commentary.
          - Return only the product description text in ${language}.`
      },
    ];

    let userPrompt = `
Generate a product description based on these inputs:
- Product Name: ${productName}
- Platform: ${platform}
- Tone of Voice: ${tone}
- Target Audience: ${targetAudience || "General Customers"}
- Key Features: ${features}
- Length Preference: ${lengthPreference}
${keywords ? `- Additional Keywords: ${keywords}` : ""}

OUTPUT:
Return only the product description text in ${language}.
`;

    // Ensure we don't pass Blob URLs to OpenAI as they only accept public URLs or base64
    let processedImageUrl = imageUrl;
    if (imageUrl && imageUrl.startsWith('blob:')) {
      processedImageUrl = undefined;
    }

    if (processedImageUrl) {
      messages.push({
        role: "user",
        content: [
          { type: "text", text: userPrompt },
          { type: "image_url", image_url: { url: processedImageUrl } },
        ],
      });
    } else {
      messages.push({ role: "user", content: userPrompt });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages,
      temperature: 0.7,
      max_completion_tokens: 1500,
    });

    return response.choices[0].message.content || "Failed to generate description.";
  } catch (error) {
    console.error("OpenAI generation error:", error);
    // Fallback if image analysis fails
    if (imageUrl) {
      return generateDescription({ productName, platform, features, tone, keywords, language, imageUrl: undefined, targetAudience, lengthPreference });
    }
    throw new Error("Failed to generate description via AI.");
  }
}
