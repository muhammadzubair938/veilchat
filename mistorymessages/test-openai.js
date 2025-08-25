import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config(); // .env file load karega

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function test() {
  try {
    const res = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: "Say hi in one word" }],
    });
    console.log("✅ Key working:", res.choices[0].message.content);
  } catch (err) {
    console.error("❌ Error:", err.message);
  }
}

test();
