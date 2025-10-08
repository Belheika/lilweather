const { app, BrowserWindow } = require('electron');
require('dotenv').config();

function createWindow() {
    const win = new BrowserWindow({
        width: 400,
        height: 600,
        frame: false,
        transparent: true,
        resizable: false,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    win.loadFile('src/index.html');

    // prepare data
    const preloadData = {
        apiKey: process.env.OPENWEATHER_API_KEY
    };

    // Inject data
    win.webContents.executeJavaScript(`
        window.APP_CONFIG = ${JSON.stringify(preloadData)};
        console.log("Config loaded:", window.APP_CONFIG.apiKey ? "YES" : "NO");
    `);

    // for the devtools
    const devtools = new BrowserWindow();
    win.webContents.setDevToolsWebContents(devtools.webContents);
    win.webContents.openDevTools({ mode: 'detach' });

    // for the button title bar
    ipcMain.on('window-control', (event, action) => {
        if (action === 'minimize') {
            win.minimize();
        } else if (action === 'close') {
            win.close();
        }
    });
}

app.whenReady().then(createWindow);