const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: '', // 🔒 Replace with your actual key
});

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
    },
  });

  win.loadFile('index.html');
}

// 📩 Handle messages from renderer
ipcMain.handle('summarize-news', async (event, fullText) => {
  const res = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      { role: 'system', content: 'Summarize the following news headlines in a short, friendly tone:' },
      { role: 'user', content: fullText },
    ],
  });

  return res.choices[0].message.content;
});

app.whenReady().then(createWindow);