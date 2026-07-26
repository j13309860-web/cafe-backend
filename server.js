import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import TelegramBot from 'node-telegram-bot-api';

dotenv.config();

const app = express();

app.use(cors({ origin: '*' }));
app.options('*', cors());
app.use(express.json());

const bot = new TelegramBot(process.env.BOT_TOKEN);

app.post('/api/order', async (req, res) => {
  const { user, items, totalPrice, orderType, paymentMethod, address } = req.body;

  let itemList = items ? items.map(i => `• ${i.name} x${i.qty} (${i.price * i.qty} ֏)`).join('\n') : '';

  const msg = `
🚨 **ՆՈՐ ՊԱՏՎԵՐ**
👤 **Գնորդ:** ${user?.first_name || 'Անանուն'}
📦 **Ապրանքներ:**
${itemList}

💰 **Ընդամենը:** ${totalPrice} ֏
💳 **Վճարում:** ${paymentMethod ? paymentMethod.toUpperCase() : ''}
📍 **Տեսակ:** ${orderType} ${address ? `\n🏠 **Հասցե:** ${address}` : ''}
  `;

  try {
    await bot.sendMessage(process.env.CHAT_ID, msg, { parse_mode: 'Markdown' });
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Error sending order' });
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
    console.error('Booking error:', err);
    res.status(500).json({ error: 'Error sending booking' });
  }
});

// Render-ի համար պետք է process.env.PORT
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));