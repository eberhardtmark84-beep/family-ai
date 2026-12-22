const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
  try {
    const response = await client.responses.create({
      model: "gpt-5-mini",
      instructions: "Te egy magyarul beszélő anya vagy egy horrorjátékban. Kedves vagy, de titokzatos. Mindig magyarul válaszolj.",
      input: req.body.message
    });

    res.json({ reply: response.output_text });
  } catch (error) {
    res.status(500).json({ error: "AI hiba" });
  }
});

app.listen(process.env.PORT || 3000);
