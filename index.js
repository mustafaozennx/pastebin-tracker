import express from "express";
import fetch from "node-fetch";

const app = express();

// 🔴 Buraya kendi bilgilerini yaz
const BOT_TOKEN = "8051333385:AAF490Rl9-CBJ-Tw5cfIB5PfvUkzVG4uFVc";
const CHAT_ID = "6438612027";
const PASTEBIN_URL = "https://pastebin.com/raw/EDJNBhmH";

app.get("/", async (req, res) => {
  const text = `🚨 Biri Pastebin linkine tıkladı! IP: ${req.ip}`;
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: CHAT_ID, text }),
  });

  res.redirect(PASTEBIN_URL);
});

app.listen(3000, () => console.log("Server çalışıyor..."));
