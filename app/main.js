// Stick Story 2: Threads, the desktop app. Runs the game page in its own window.
// Updates: every push builds a new game. The app downloads just the new page and opens it. A bigger change replaces the whole app.
const { app, BrowserWindow, ipcMain, protocol, net, shell } = require('electron');
const path = require('path'), fs = require('fs'), crypto = require('crypto');
const { build: BUILD, app: APPREV = 0 } = require('./build.json');
const FEED = 'https://github.com/TyreeMystic/Stick-Story-2-Threads/releases/download/latest/';
const BUNDLED = path.join(__dirname, '..', 'game', 'index.html'), ID = 'com.tyreemystic.stickstory2';

// The first time only: bring over the save of somebody who played this inside the first Stick Story.
try {
  const mine = path.join(app.getPath('userData'), 'Local Storage'), old = path.join(app.getPath('appData'), 'Stick Story', 'Local Storage');
  if (!fs.existsSync(mine) && fs.existsSync(old)) fs.cpSync(old, mine, { recursive: true, filter: f => path.basename(f) !== 'LOCK' });
} catch (e) {}

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
// laptops with two graphics chips give a window the slow one unless it asks
app.commandLine.appendSwitch('force_high_performance_gpu');
// one fixed address, so saves stay put after updates
protocol.registerSchemesAsPrivileged([{ scheme: 'stick', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
if (!app.requestSingleInstanceLock()) app.quit();

const dir = () => path.join(app.getPath('userData'), 'game');
let bad = false; // a downloaded page that would not open: go back to the one that came with the app
function current() {
  try {
    const v = JSON.parse(fs.readFileSync(path.join(dir(), 'version.json'), 'utf8')), file = path.join(dir(), 'index.html');
    // only the build that downloaded a page may open it, so an older release installed on purpose stays old
    if (!bad && v.from === BUILD && v.build > BUILD && v.sha256 === crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')) return { file, build: v.build };
  } catch (e) {}
  return { file: BUNDLED, build: BUILD };
}
const get = async f => { const r = await net.fetch(FEED + f + '?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) throw new Error('http ' + r.status); return Buffer.from(await r.arrayBuffer()); };
const feed = async () => JSON.parse((await get('version.json')).toString('utf8'));

let win;
// what he is doing, on his Discord profile. somebody pressing Join there gets the room's code here, and the page asks for it
let joinCode = '';
const DID = '1585488045921280197', discord = require('./discord')(DID, code => { joinCode = code; if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
ipcMain.handle('discord:join', () => { const c = joinCode; joinCode = ''; return c; });
ipcMain.on('discord', (e, v) => { if (win && e.sender === win.webContents) discord.update(v); });
app.on('before-quit', () => discord.clear());
function open() {
  win = new BrowserWindow({ width: 1280, height: 720, useContentSize: true, backgroundColor: '#050308', title: 'Stick Story 2: Threads', autoHideMenuBar: true, show: false,
    icon: path.join(__dirname, 'icon.png'), webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, backgroundThrottling: false } });
  win.removeMenu();
  win.once('ready-to-show', () => win.show());
  win.webContents.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && (i.key === 'F11' || (i.alt && i.key === 'Enter'))) { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); } });
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https:/.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('stick://')) e.preventDefault(); });
  // if the game itself ever dies, open it again rather than leaving a white window
  let died = 0;
  win.webContents.on('render-process-gone', () => discord.clear());
  win.webContents.on('render-process-gone', (e, d) => { if (d.reason === 'clean-exit' || ++died > 3) return; if (died > 1) bad = true; setTimeout(() => win && win.loadURL('stick://game/index.html'), 300); });
  win.loadURL('stick://game/index.html');
}
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
ipcMain.handle('quit', () => app.quit());
ipcMain.handle('full', (e, ask) => { if (!ask) win.setFullScreen(!win.isFullScreen()); return ask ? win.isFullScreen() : new Promise(r => setTimeout(() => r(win.isFullScreen()), 250)); });
ipcMain.handle('upd:check', async () => { const j = await feed(); return { build: Math.max(j.build | 0, (j.app | 0) > APPREV && APPREV ? (j.build | 0) : 0), current: current().build }; });
ipcMain.handle('upd:apply', async () => {
  try {
    const j = await feed();
    if (APPREV && (j.app | 0) > APPREV) return await wholeApp(j);
    if ((j.build | 0) <= current().build) return true;
    const page = await get('index.html'), sum = crypto.createHash('sha256').update(page).digest('hex');
    if (sum !== j.sha256) return false;
    fs.mkdirSync(dir(), { recursive: true });
    fs.writeFileSync(path.join(dir(), 'index.tmp'), page);
    fs.renameSync(path.join(dir(), 'index.tmp'), path.join(dir(), 'index.html'));
    fs.writeFileSync(path.join(dir(), 'version.json'), JSON.stringify({ build: j.build | 0, sha256: sum, from: BUILD }));
    bad = false; setTimeout(() => win && win.loadURL('stick://game/index.html'), 400);
    return true;
  } catch (e) { return false; }
});
async function wholeApp(j) {
  const portable = process.env.PORTABLE_EXECUTABLE_FILE, name = portable ? 'StickStory2.exe' : 'StickStory2-Setup.exe', buf = await get(name);
  if (buf.length < 20e6 || crypto.createHash('sha256').update(buf).digest('hex') !== (j.files || {})[name]) return false;
  const tmp = path.join(app.getPath('temp'), 'StickStory2-update-' + Date.now() + '.exe'); fs.writeFileSync(tmp, buf);
  const { spawn } = require('child_process');
  if (portable) {
    const bat = path.join(app.getPath('temp'), 'stickstory2-update.bat');
    fs.writeFileSync(bat, `@echo off\r\nping 127.0.0.1 -n 3 > nul\r\n:retry\r\ncopy /Y "${tmp}" "${portable}" > nul || (ping 127.0.0.1 -n 2 > nul & goto retry)\r\nstart "" "${portable}"\r\ndel "${tmp}"\r\n`);
    spawn('cmd.exe', ['/c', bat], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
  } else spawn(tmp, [], { detached: true, stdio: 'ignore' }).unref();
  setTimeout(() => app.quit(), 600);
  return true;
}
// a shortcut with the game's own picture, made once
function shortcut(force) {
  if (process.platform !== 'win32') return false;
  try {
    const flag = path.join(app.getPath('userData'), 'shortcut.done'); if (!force && fs.existsSync(flag)) return false;
    const ico = path.join(app.getPath('userData'), 'StickStory2.ico'); fs.writeFileSync(ico, fs.readFileSync(path.join(__dirname, 'icon.ico')));
    const target = process.env.PORTABLE_EXECUTABLE_FILE || process.execPath, lnk = path.join(app.getPath('desktop'), 'Stick Story 2 Threads.lnk');
    const ok = shell.writeShortcutLink(lnk, fs.existsSync(lnk) ? 'replace' : 'create', { target, cwd: path.dirname(target), icon: ico, iconIndex: 0, description: 'Stick Story 2: Threads', appUserModelId: ID });
    fs.writeFileSync(flag, '1'); return ok;
  } catch (e) { return false; }
}
ipcMain.handle('shortcut', () => shortcut(true));
app.whenReady().then(() => {
  if (process.platform === 'win32') app.setAppUserModelId(ID);
  shortcut(false);
  // so Discord can open the game when it is shut
  if (app.isPackaged && process.platform === 'win32') app.setAsDefaultProtocolClient('discord-' + DID, process.env.PORTABLE_EXECUTABLE_FILE || process.execPath);
  protocol.handle('stick', () => new Response(fs.readFileSync(current().file), { headers: { 'content-type': 'text/html; charset=utf-8' } }));
  open();
});
app.on('window-all-closed', () => app.quit());
