const { contextBridge, ipcRenderer: r } = require('electron');
contextBridge.exposeInMainWorld('stickApp', { check: () => r.invoke('upd:check'), apply: () => r.invoke('upd:apply'), full: () => r.invoke('full', false), isFull: () => r.invoke('full', true), shortcut: () => r.invoke('shortcut'), discord: v => r.send('discord', v), quit: () => r.invoke('quit') });
