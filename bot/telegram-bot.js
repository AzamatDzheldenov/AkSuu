const guide = require("./knowledge");
const fs = require("node:fs");
const path = require("node:path");

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;

  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const value = trimmed.slice(separatorIndex + 1).trim().replace(/^["']|["']$/g, "");
    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.join(__dirname, "..", ".env"));

const token = process.env.TELEGRAM_BOT_TOKEN;
const api = token ? `https://api.telegram.org/bot${token}` : "";
let offset = 0;

if (!token) {
  console.error("Set TELEGRAM_BOT_TOKEN before starting the bot.");
  process.exit(1);
}

const keyboard = {
  inline_keyboard: [
    [{ text: "🏛 Об архитектуре", callback_data: "architecture" }],
    [{ text: "🗺 Как добраться", callback_data: "route" }],
    [{ text: "📸 Галерея объектов", callback_data: "gallery" }],
    [{ text: "💬 Задать вопрос гиду", callback_data: "question" }],
  ],
};

async function telegram(method, payload) {
  const response = await fetch(`${api}/${method}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`${method} failed: ${text}`);
  }

  return response.json();
}

function sendMessage(chatId, text, replyMarkup = undefined) {
  return telegram("sendMessage", {
    chat_id: chatId,
    text,
    reply_markup: replyMarkup,
  });
}

async function handleMessage(message) {
  const chatId = message.chat.id;
  const text = message.text || "";

  if (text === "/start" || text === "/menu") {
    await sendMessage(chatId, guide.getWelcome(), keyboard);
    return;
  }

  await sendMessage(chatId, guide.answer(text), keyboard);
}

async function handleCallback(callbackQuery) {
  const chatId = callbackQuery.message.chat.id;
  const data = callbackQuery.data;

  await telegram("answerCallbackQuery", { callback_query_id: callbackQuery.id });

  if (data === "question") {
    await sendMessage(chatId, "Напишите вопрос одним сообщением. Я отвечу только по материалам об Ак-Суу.");
    return;
  }

  await sendMessage(chatId, guide.menu[data] || guide.getWelcome(), keyboard);
}

async function poll() {
  try {
    const response = await telegram("getUpdates", {
      offset,
      timeout: 30,
      allowed_updates: ["message", "callback_query"],
    });

    for (const update of response.result) {
      offset = update.update_id + 1;
      if (update.message) await handleMessage(update.message);
      if (update.callback_query) await handleCallback(update.callback_query);
    }
  } catch (error) {
    console.error(error.message);
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }

  poll();
}

console.log("Ak-Suu Telegram guide is running.");
poll();
