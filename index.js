
const http = require("http");

const PORT = process.env.PORT || 3000;
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end("Telegram notification service is running.");
  }

  res.writeHead(404);
  res.end("Not found");
});

async function sendTestMessage() {
  if (!TOKEN || !CHAT_ID) {
    throw new Error("Missing Telegram environment variables.");
  }

  const response = await fetch(
    `https://api.telegram.org/bot${TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: "✅ Telegram 通知服务部署成功！\n\n商品监控系统已经准备好接入。"
      })
    }
  );

  const result = await response.json();

  if (!response.ok || !result.ok) {
    throw new Error("Telegram API request failed: " + result.description);
  }

  console.log("Telegram test message sent successfully.");
}

server.listen(PORT, "0.0.0.0", async () => {
  console.log(`Service listening on port ${PORT}`);

  try {
    await sendTestMessage();
  } catch (error) {
    console.error(error.message);
  }
});
