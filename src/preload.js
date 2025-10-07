const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // App lifecycle
  appReady: () => ipcRenderer.invoke('app-ready'),
  getAppInfo: () => ipcRenderer.invoke('get-app-info'),
  
  // Phase 5: Ask feature
  askQuestion: (question) => ipcRenderer.invoke('ask-question', question),
  captureScreen: () => ipcRenderer.invoke('capture-screen'),
  
  // Settings
  getSettings: () => ipcRenderer.invoke('get-settings'),
  updateSettings: (settings) => ipcRenderer.invoke('update-settings', settings),
  
  // Session management
  getCurrentSession: () => ipcRenderer.invoke('get-current-session'),
  endCurrentSession: () => ipcRenderer.invoke('end-current-session'),
  
  // Window management
  toggleWindowVisibility: () => ipcRenderer.invoke('toggle-window-visibility'),
  setInvisibleMode: () => ipcRenderer.invoke('set-invisible-mode'),
  getWindowState: () => ipcRenderer.invoke('get-window-state')
});
