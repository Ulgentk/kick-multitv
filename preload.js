const { ipcRenderer } = require('electron');

let messageCount = 0;

// Mesaj sayısını kontrol et
setInterval(() => {
    const messages = document.querySelectorAll('.chat-entry');
    if (messages && messages.length > messageCount + 5) {
        ipcRenderer.send('hype-alert', { active: true });
    }
    if (messages) {
        messageCount = messages.length;
    }
}, 5000);

// İzleyici sayısını kontrol et
setInterval(() => {
    const viewerElement = document.querySelector('.viewer-count');
    if (viewerElement) {
        ipcRenderer.send('viewer-update', viewerElement.innerText);
    }
}, 10000);