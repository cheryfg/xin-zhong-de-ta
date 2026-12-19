const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('node:path');

app.commandLine.appendSwitch('lang', 'zh-CN');

function createMenu() {
  const link = (label, url) => ({ label, click: () => shell.openExternal(url) });
  return Menu.buildFromTemplate([
    { label: '文件', submenu: [{ label: '退出', role: 'quit' }] },
    { label: '编辑', submenu: [
      { label: '撤销', role: 'undo' },
      { label: '重做', role: 'redo' },
      { type: 'separator' },
      { label: '剪切', role: 'cut' },
      { label: '复制', role: 'copy' },
      { label: '粘贴', role: 'paste' },
      { label: '删除', role: 'delete' },
      { type: 'separator' },
      { label: '全选', role: 'selectAll' }
    ] },
    { label: '查看', submenu: [
      { label: '刷新', role: 'reload' },
      { label: '强制刷新', role: 'forceReload' },
      { label: '切换开发者工具', role: 'toggleDevTools' },
      { type: 'separator' },
      { label: '实际大小', role: 'resetZoom' },
      { label: '放大', role: 'zoomIn' },
      { label: '缩小', role: 'zoomOut' },
      { type: 'separator' },
      { label: '切换全屏', role: 'togglefullscreen' }
    ] },
    { label: '窗口', submenu: [
      { label: '最小化', role: 'minimize' },
      { label: '最大化或还原', role: 'zoom' },
      { label: '关闭窗口', role: 'close' }
    ] },
    { label: '帮助', submenu: [
      link('了解 Electron', 'https://www.electronjs.org/zh/'),
      link('中文开发文档', 'https://www.electronjs.org/zh/docs/latest/'),
      link('社区讨论（英文）', 'https://discord.gg/electronjs'),
      link('搜索问题（英文）', 'https://github.com/electron/electron/issues')
    ] }
  ]);
}

function createWindow() {
  const window = new BrowserWindow({
    icon: path.join(__dirname, 'build/icon-options/01-profile.ico'),
    width: 1100,
    height: 760,
    minWidth: 720,
    minHeight: 520,
    webPreferences: { contextIsolation: true }
  });

  window.loadFile('index.html');
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(createMenu());
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
