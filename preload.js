const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  summarizeNews: (text) => ipcRenderer.invoke('summarize-news', text),
});