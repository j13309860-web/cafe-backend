import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import TelegramBot from 'node-telegram-bot-api';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const bot = new TelegramBot(process.env.BOT_TOKEN, { polling: true });

app.post('/api/order', async (req, res) => {
  const { user, items, totalPrice, orderType, paymentMethod, address } = req.body;

  let itemList = items.map(i => `• ${i.name} x${i.qty} (${i.price * i.qty} ֏)`).join('\n');

  const msg = `
🚨 **ՆՈՐ ՊԱՏՎԵՐ**
👤 **Գնորդ:** ${user.first_name}
📦 **Ապրանքներ:**
${itemList}

💰 **Ընդամենը:** ${totalPrice} ֏
💳 **Վճարում:** ${paymentMethod.toUpperCase()}
📍 **Տեսակ:** ${orderType} ${address ? `\n🏠 **Հասցե:** ${address}` : ''}
  `;

  try {
    await bot.sendMessage(process.env.CHAT_ID, msg, { parse_mode: 'Markdown' });
    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error' });
  }
});

app.post('/api/booking', async (req, res) => {
  const { name, phone, date, time, guests } = req.body;

  const msg = `
📅 **ՆՈՐ ՍԵՂԱՆԻ ԱՄՐԱԳՐՈՒՄ**
👤 **Անուն:** ${name}
📞 **Հեռախոս:** ${phone}
📅 **Ամսաթիվ:** ${date} | ⏰ ${time}
👥 **Քանակ:** ${guests} անձ
  `;

  try {
    await bot.sendMessage(process.env.CHAT_ID, msg, { parse_mode: 'Markdown' });
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Error' });
  }
});

app.listen(5000, () => console.log('Backend running on port 5000'));