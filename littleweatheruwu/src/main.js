const { app, BrowserWindow, ipcMain } = require('electron');
require('electron-reload')(__dirname); /*reload code*/

function createWindow() {
  const win = new BrowserWindow({
    width: 400,
    height: 600,
    frame: false,
    transparent: true,
    resizable: false,
    frame: false,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('src/index.html');

  // TA TECHNIQUE POUR DEVTOOLS DÉTACHÉES
  const devtools = new BrowserWindow();
  win.webContents.setDevToolsWebContents(devtools.webContents);
  win.webContents.openDevTools({ mode: 'detach' });

     ipcMain.on('window-control', (event, action) => {
          if (action === 'minimize') {
              win.minimize();
          } else if (action === 'close') {
              win.close();
          }
      });
  }






app.whenReady().then(createWindow);