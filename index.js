const { app, BrowserWindow, Menu, session } = require('electron');
const path = require('path');

async function createWindow() {
  Menu.setApplicationMenu(null);

  // 👉 MoKick eklentisini persist:kick_session oturumuna yüklüyoruz
  try {
    const kickSession = session.fromPartition('persist:kick_session');
    await kickSession.loadExtension(path.join(__dirname, 'mokick'));
    console.log('MoKick eklentisi başarıyla yüklendi!');
  } catch (error) {
    console.error('MoKick yüklenirken hata oluştu:', error);
  }

  const win = new BrowserWindow({
    width: 1400,
    height: 800,
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webSecurity: false,
      webviewTag: true // <-- Webview bileşenini aktif eder
    }
  });

  win.loadFile('index.html');

  // "Kick ile Giriş Yap" butonuna tıklandığında açılan pencerenin, 
  // sohbetle birebir aynı oturum havuzunu (partition) paylaşmasını sağlıyoruz
  win.webContents.setWindowOpenHandler(({ url }) => {
    return {
      action: 'allow',
      overrideBrowserWindowOptions: {
        autoHideMenuBar: true,
        webPreferences: {
          nodeIntegration: true,
          contextIsolation: false,
          partition: 'persist:kick_session' // <-- Ortak oturum anahtarı
        }
      }
    };
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});