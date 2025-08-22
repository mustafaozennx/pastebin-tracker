const express = require("express");
const fetch = require("node-fetch");

const app = express();

// Buraya kendi bilgilerini koy
const BOT_TOKEN = "8051333385:AAF490Rl9-CBJ-Tw5cfIB5PfvUkzVG4uFVc";
const CHAT_ID = "6438612027";
const PASTEBIN_URL = "https://pastebin.com/raw/EDJNBhmH"; // Senin pastebin linkin

app.get("/", async (req, res) => {
  // Telegram’a bildirim gönder
  const text = `🚨 Biri Pastebin linkine tıkladı! IP: ${req.ip}`;
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: CHAT_ID, text }),
  });

  // Sonra pastebin linkine yönlendir
  res.redirect(PASTEBIN_URL);
});

// Sunucu çalıştır
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Çalışıyor: http://localhost:${PORT}`));
