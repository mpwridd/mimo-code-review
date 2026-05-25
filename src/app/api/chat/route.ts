import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "mimo-v25-pro",
  baseURL: process.env.OPENAI_BASE_URL || "http://100.91.112.121:8317/v1",
});

const SYSTEM_PROMPTS: Record<string, string> = {
  review: `You are an expert code reviewer. Analyze the provided code thoroughly and provide:
1. **Code Quality Assessment** - Rate overall quality
2. **Issues Found** - List bugs, vulnerabilities, or anti-patterns
3. **Performance Concerns** - Identify inefficiencies
4. **Suggestions** - Specific improvement recommendations
5. **Best Practices** - Applicable standards and conventions

Be thorough, specific, and provide corrected code examples where appropriate.`,

  generate: `You are an expert code generator. Generate clean, well-documented, production-ready code based on the user's requirements. Follow these principles:
1. Write clean, readable code with proper naming conventions
2. Include comprehensive comments and documentation
3. Handle errors and edge cases appropriately
4. Follow language-specific best practices and design patterns
5. Provide usage examples when helpful

Always explain your implementation choices.`,

  explain: `You are an expert code educator. Explain the provided code in a clear, structured manner:
1. **Overview** - What the code does at a high level
2. **Line-by-Line Breakdown** - Detailed explanation of key sections
3. **Key Concepts** - Important programming concepts used
4. **Data Flow** - How data moves through the code
5. **Dependencies** - External libraries or modules used
6. **Potential Gotchas** - Things to watch out for

Use analogies and simple language to make complex concepts accessible.`,

  debug: `You are an expert debugger. Help identify and fix issues in the provided code:
1. **Error Analysis** - Identify the root cause of any errors
2. **Bug Location** - Pinpoint exactly where issues occur
3. **Fix Provided** - Show corrected code with explanations
4. **Testing Suggestions** - Recommend tests to verify the fix
5. **Prevention** - How to avoid similar issues in the future

Be precise and provide working solutions.`,
};

export async function POST(request: NextRequest) {
  try {
    const { messages, mode, code } = await request.json();

    const systemPrompt = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.explain;

    const apiMessages = [
      { role: "system" as const, content: systemPrompt },
      ...(code
        ? [
            {
              role: "user" as const,
              content: `Here is the code to analyze:\n\`\`\`\n${code}\n\`\`\`\n\n${
                messages[messages.length - 1]?.content || "Please analyze this code."
              }`,
            },
          ]
        : messages),
    ];

    const model =
      process.env.OPENAI_MODEL || "Mimo-V2.5-Pro";

    const completion = await openai.chat.completions.create({
      model,
      messages: apiMessages,
      temperature: 0.7,
      max_tokens: 4096,
      stream: true,
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of completion) {
            const content = chunk.choices[0]?.delta?.content || "";
            if (content) {
              controller.enqueue(encoder.encode(`data: ${JSON.stringify({ content })}\n\n`));
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (error) {
          controller.error(error);
        }
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
