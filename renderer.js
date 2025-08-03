const Parser = require('rss-parser');
const parser = new Parser();

const button = document.getElementById('read-news');
const output = document.getElementById('news-output');

button.addEventListener('click', async () => {
  const feed = await parser.parseURL('https://feeds.bbci.co.uk/news/rss.xml');

  const topNews = feed.items.slice(0, 5).map((item, index) => `${index + 1}. ${item.title}`).join('\n');

  const summary = await window.api.summarizeNews(topNews);

  output.textContent = summary;

  const utterance = new SpeechSynthesisUtterance(summary);
  speechSynthesis.speak(utterance);
});