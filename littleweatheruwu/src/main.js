const { app, BrowserWindow, ipcMain } = require('electron');
require('dotenv').config();

function createWindow() {
    const win = new BrowserWindow({
            width: 400,
            height: 600,
            frame: false,
            transparent: true,
            resizable: false,
            enableBlinkFeatures: 'Geolocation',
        webPreferences: { nodeIntegration: true, contextIsolation: false }
    });

    win.loadFile('src/index.html');

     win.webContents.session.setPermissionRequestHandler((webContents, permission, callback) => {
            if (permission === 'geolocation') {
                callback(true); // ← Autoriser la géolocalisation
            } else {
                callback(false);
            }
        });


    // Inject API key
    win.webContents.executeJavaScript(`
        window.APP_CONFIG = { apiKey: "${process.env.OPENWEATHER_API_KEY}" };
    `);

    // DevTools in separate window
    const devtools = new BrowserWindow();
    win.webContents.setDevToolsWebContents(devtools.webContents);
    win.webContents.openDevTools({ mode: 'detach' });

    // Window controls
    ipcMain.on('window-control', (event, action) => {
        if (action === 'minimize') win.minimize();
        if (action === 'close') win.close();
    });
}

app.whenReady().then(createWindow);