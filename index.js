const express = require('express');
const mineflayer = require('mineflayer');

const app = express();
app.get('/', (req, res) => res.send('LegoSMP Bot Online!'));
app.listen(3000);

function createBot() {
  const bot = mineflayer.createBot({
    host: 'legosmp.mcsh.io',
    port: 19132, 
    username: 'LegoBot_247'
  });

  bot.on('spawn', () => {
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => setTimeout(createBot, 5000));
  bot.on('error', (err) => console.log(err));
}

createBot();
