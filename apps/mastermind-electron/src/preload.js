// See the Electron documentation for details on how to use preload scripts:
// https://www.electronjs.org/docs/latest/tutorial/process-model#preload-scripts

const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electronAPI", {
  sendMessage: (message) => ipcRenderer.send("message-to-main", message),
  onReply: (callback) =>
    ipcRenderer.on("message-from-main", (event, message) => callback(message)),
  disconnect: (callback) => ipcRenderer.removeListener("message-from-main", callback)
});
