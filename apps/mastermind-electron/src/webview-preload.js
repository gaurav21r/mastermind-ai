/**
 * Webview Preload Script
 * 
 * This script runs in the context of each webview (ChatGPT, Claude, Perplexity, Gemini).
 * It sets up the communication bridge between injected DOM elements and the parent renderer.
 * 
 * Communication flow:
 * Injected Element (click) -> window.mastermindBridge.sendToHost() -> ipcRenderer.sendToHost() 
 * -> parent webview 'ipc-message' event -> React handler
 */

try {
    const { ipcRenderer, contextBridge } = require('electron');
    
    // Use contextBridge to expose the API to the main world (where executeJavaScript runs)
    contextBridge.exposeInMainWorld('mastermindBridge', {
        /**
         * Send a message to the parent renderer (React component)
         * @param {string} channel - The event channel name
         * @param {any} data - The data to send
         */
        sendToHost: (channel, data) => {
            console.log('[Mastermind-Preload] Sending to host:', channel, data);
            ipcRenderer.sendToHost(channel, data);
        },

        /**
         * Listen for messages from the parent renderer
         * @param {string} channel - The event channel name
         * @param {function} callback - Handler function receiving the data
         */
        onHostMessage: (channel, callback) => {
            ipcRenderer.on(channel, (event, data) => callback(data));
        },

        /**
         * Remove a listener for messages from the parent renderer
         * @param {string} channel - The event channel name
         * @param {function} callback - The handler to remove
         */
        offHostMessage: (channel, callback) => {
            ipcRenderer.removeListener(channel, callback);
        }
    });

    // Signal that the bridge is ready
    console.log('[Mastermind-Preload] Bridge initialized successfully via contextBridge');
} catch (err) {
    console.error('[Mastermind-Preload] Failed to initialize bridge:', err);
    
    // Fallback: Use console.log with a special prefix that can be parsed
    window.mastermindBridge = {
        sendToHost: (channel, data) => {
            // This will be caught by the 'console-message' event on the webview
            console.log('__MASTERMIND_IPC__:' + JSON.stringify({ channel, data }));
        },
        onHostMessage: () => {},
        offHostMessage: () => {}
    };
    console.log('[Mastermind-Preload] Using console fallback bridge');
}
