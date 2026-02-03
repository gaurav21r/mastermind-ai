require("./errorHandler");
const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("node:path");
const fs = require("fs");
const serve = require("electron-serve").default;
const axios = require("axios");

// Determine the appropriate directory for serving files
let distPath = "dist-web";
if (app.isPackaged) {
  // In production, the dist-web directory is in extraResources
  distPath = path.join(process.resourcesPath, "dist-web");
}

serve({ directory: distPath });

console.log("serve", serve);


// Handle creating/removing shortcuts on Windows when installing/uninstalling.
if (require("electron-squirrel-startup")) {
  app.quit();
}
let mainWindow = null;
const createWindow = () => {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    icon: path.resolve(__dirname, "assets/logos/MastermindLogo.icns"),
    width: 1150,
    height: 900,
    frame: true,
    alwaysOnTop: false,
    transparent: false,
    webPreferences: {
      preload: MAIN_WINDOW_PRELOAD_WEBPACK_ENTRY,
      webviewTag: true,
    },
    movable: true,
    x: 520,
    y: 0,
  });

  
  
  // Check if app is packaged and load appropriate URL
  if (app.isPackaged) {
    mainWindow.loadURL("app://./Mastermind");
  } else {
    mainWindow.loadURL("http://localhost:3001/Mastermind");
  }

  // Window is unpinned by default
  mainWindow.setAlwaysOnTop(false);
  // mainWindow.setOpacity(0.5);

  
  mainWindow.setFullScreenable(false);

  // mainWindow.setSkipTaskbar(true);

  // Open the DevTools.
  //mainWindow.webContents.openDevTools();
};

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();

  // On OS X it's common to re-create a window in the app when the
  // dock icon is clicked and there are no other windows open.
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and import them here.

const settingsPath = path.join(app.getPath("userData"), "settings.json");
console.log("settingsPath", settingsPath);

// Handle IPC messages from renderer
ipcMain.on("message-to-main", async (event, message) => {
  console.log("Received message in main process:", message);
  // Send a reply back to the renderer
  //event.reply("message-from-main", `Main process received: ${message}`);

  switch (message) {
    case "decreaseWindowHeight":
      mainWindow.setSize(WINDOW_WIDTH, WINDOW_HEIGHT, true);
      break;
    case "increaseWindowHeight":
      mainWindow.setSize(WINDOW_WIDTH, WINDOW_HEIGHT + 600, true);
      break;

    case "getSettings":
      try {
        const data = JSON.parse(fs.readFileSync(settingsPath, "utf8"));
        mainWindow?.setOpacity(data?.opacity);
        event.reply("message-from-main", {
          type: "settings",
          data: data,
          error: null,
        });
      } catch (error) {
        console.error(error, "!!!error!!!");
        event.reply("message-from-main", {
          type: "error",
          data: null,
          error: error.message,
        });
      }
      break;
  
  
  }
  console.log("message?.type", message?.type);
  switch (message?.type){
    case "saveSettings":
      try {
        mainWindow?.setOpacity(message?.settings?.opacity);
        // Convert settings object to JSON string with pretty formatting
        const settingsJson = JSON.stringify(message.settings, null, 2);

        // Write to file
        fs.writeFileSync(settingsPath, settingsJson, {
          encoding: "utf8",
          flag: "w",
        });
        // Send success response
        event.reply("message-from-main", {
          type: "saveResult",
          success: true,
          error: null,
        });
      } catch (error) {
        console.error(error, "!!!error!!!");
        // Send error response if something went wrong
        event.reply("message-from-main", {
          type: "saveResult",
          success: false,
          error: error.message,
        });
      }
      break;
    case "exitApp":
      app.quit();
      break;

    case 'pinWindow':
      if (message?.isPinned){
        mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
        mainWindow.setAlwaysOnTop(true, "screen-saver");
      } else {
        mainWindow.setVisibleOnAllWorkspaces(false);
        mainWindow.setAlwaysOnTop(false);
      }
      break;

    case 'getFocusTimesFromTickTick':
      try {
        const {startDate, endDate} = message?.payload
        const response = await axios.get(`https://api.ticktick.com/api/v2/pomodoros/statistics/heatmap/${startDate}/${endDate}`, {
          headers: {
            'accept': 'application/json, text/plain, */*',
            'accept-language': 'en-US,en;q=0.9,en-IN;q=0.8',
            'cache-control': 'no-cache',
            'hl': 'en_US',
            'origin': 'https://ticktick.com',
            'pragma': 'no-cache',
            'priority': 'u=1, i',
            'referer': 'https://ticktick.com/',
            'sec-ch-ua': '"Not;A=Brand";v="99", "Microsoft Edge";v="139", "Chromium";v="139"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"macOS"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-site',
            'traceid': '68b0677175df2767c0b6dff4',
            'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 Edg/139.0.0.0',
            'x-csrftoken': '',
            'x-device': '{"platform":"web","os":"macOS 10.15.7","device":"Chrome 139.0.0.0","name":"","version":6370,"id":"65cc73b4b5620446f12813c6","channel":"website","campaign":"","websocket":"68b066fc75df2767c0b6dfb5"}',
            'x-tz': 'Asia/Calcutta',
            'Cookie': '_ga=GA1.1.396400524.1741160520; t=0CAB80045A64122B85F550F2CD665F40FF0D3ACBCC2682B7B4CB42ECD8649E2CB26490C73D7874E77A9D2A2F39C63AE88FFBF6B77387A753CF28FD6DA8BA7749656669003123A2B4E28A32A7E7F69CEED180DB573C1E3F0C0F737B04288063C82B0DD3024CFC6939667564C11D2924CF711F9CAEDB90785891D416914ECCC6512B0DD3024CFC6939DA1F5526964EBCA8A206E5C1F629A57B46FF7B201A33C014BEB1BEE53A3D903473338A8A467C07C9; ext_name=ojplmecpdpgccookcobabopnaifgidhf; oai=AA6880D4D044CB160D15D6E48F7C1E98C1BB8A442B5AB9B2889B1F949AC761423D3F7474583007B694EE092CDFE910AFC763330A42A331F54F7BFE06BC4B2D80CD1CE83648A7B95F57D7CA5C7270A41A57BB683DD14700E2B1D1C6469BFEAF6BD3056E5F14F48270E44668DF13100CB3CCC5BCAA17901312E02CC5B6322A5F8C903BEA1EA7223B6D483EB32B08039CB9F27EF51C713EB29B; SESSION=MGMzNjczOGYtOTU4Ny00MzU4LTg5YjAtMjc1Yzg4MDZmN2Q1; _ga_TM2QKQ5S5Q=GS2.1.s1756387267$o297$g1$t1756391175$j49$l0$h0; AWSALB=JzlwlEMqHl+ENaxhKAHdzBqFE8ZvF64si6kGWWTy8X1wZnqCBACqTAUf86fYpDWzi0SbwKF1iuZPrr2u5LXWzkAgQAOfcc6ou6H3vQ6IkYUrw3o2+F9nAN48jgC0ZDj8zqGGhirsUpwdqNfqKZ+Xb9ZRObIEbVviAGPoBj8oRzB5hOb2/Ul8EHcyg5924g==; AWSALBCORS=JzlwlEMqHl+ENaxhKAHdzBqFE8ZvF64si6kGWWTy8X1wZnqCBACqTAUf86fYpDWzi0SbwKF1iuZPrr2u5LXWzkAgQAOfcc6ou6H3vQ6IkYUrw3o2+F9nAN48jgC0ZDj8zqGGhirsUpwdqNfqKZ+Xb9ZRObIEbVviAGPoBj8oRzB5hOb2/Ul8EHcyg5924g==; AWSALB=WgeW7PWDWPNnmmtQnNdjBUAG8StGjp8kvn/XCJMPPf/cnXo9WhHTyq6XrERldtO7z648CO0X90EM4CTIPNA2VQDz4ZEr6UV45jjZQ3Ecq6KDdgAdK3HK/fkoKiwBnX7MFP3bkjOX8pwtZPRg/fg1XPLhY0LEaQ7Mn94LjXTo0Dp1EJrClEAYq3pH5luwaQ==; AWSALBCORS=WgeW7PWDWPNnmmtQnNdjBUAG8StGjp8kvn/XCJMPPf/cnXo9WhHTyq6XrERldtO7z648CO0X90EM4CTIPNA2VQDz4ZEr6UV45jjZQ3Ecq6KDdgAdK3HK/fkoKiwBnX7MFP3bkjOX8pwtZPRg/fg1XPLhY0LEaQ7Mn94LjXTo0Dp1EJrClEAYq3pH5luwaQ=='
          }
        });

        console.log('In Main and got response', response.data);

        // Send success response with the data
        event.reply("message-from-main", {
          type: "getFocusTimesFromTickTickResult",
          success: true,
          data: response.data,
          error: null
        });

      } catch (error) {
        console.error('Error fetching today\'s focus:', error);
        // Send error response
        event.reply("message-from-main", {
          type: "getFocusTimesFromTickTickResult",
          success: false,
          data: null,
          error: error.message
        });
      }
      break;
    
    case 'getCalendarEventsFromTickTick':
      try {
        const response = await axios.get('https://api.ticktick.com/api/v3/batch/check/0', {
          headers: {
            'accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
            'accept-language': 'en-US,en;q=0.9,en-IN;q=0.8',
            'cache-control': 'no-cache',
            'pragma': 'no-cache',
            'priority': 'u=0, i',
            'sec-ch-ua': '"Not;A=Brand";v="99", "Microsoft Edge";v="139", "Chromium";v="139"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"macOS"',
            'sec-fetch-dest': 'document',
            'sec-fetch-mode': 'navigate',
            'sec-fetch-site': 'none',
            'sec-fetch-user': '?1',
            'upgrade-insecure-requests': '1',
            'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 Edg/139.0.0.0',
            'Cookie': '_ga=GA1.1.396400524.1741160520; t=0CAB80045A64122B85F550F2CD665F40FF0D3ACBCC2682B7B4CB42ECD8649E2CB26490C73D7874E77A9D2A2F39C63AE88FFBF6B77387A753CF28FD6DA8BA7749656669003123A2B4E28A32A7E7F69CEED180DB573C1E3F0C0F737B04288063C82B0DD3024CFC6939667564C11D2924CF711F9CAEDB90785891D416914ECCC6512B0DD3024CFC6939DA1F5526964EBCA8A206E5C1F629A57B46FF7B201A33C014BEB1BEE53A3D903473338A8A467C07C9; ext_name=ojplmecpdpgccookcobabopnaifgidhf; oai=AA6880D4D044CB160D15D6E48F7C1E98C1BB8A442B5AB9B2889B1F949AC761423D3F7474583007B694EE092CDFE910AFC763330A42A331F54F7BFE06BC4B2D80CD1CE83648A7B95F57D7CA5C7270A41A57BB683DD14700E2B1D1C6469BFEAF6BD3056E5F14F48270E44668DF13100CB3CCC5BCAA17901312E02CC5B6322A5F8C903BEA1EA7223B6D483EB32B08039CB9F27EF51C713EB29B; SESSION=MGMzNjczOGYtOTU4Ny00MzU4LTg5YjAtMjc1Yzg4MDZmN2Q1; _ga_TM2QKQ5S5Q=GS2.1.s1756387267$o297$g1$t1756389567$j35$l0$h0; AWSALB=F4L/Q9Nd1UyoyPIMA7c3ovVGi4EmM6aCgjUF3ao7eMq6d8WH125z3bJB9F0BO+IJJvYjAR+7waBQbLAImkavdmsemAt4+wR0DHst58O1+VHyUWYNVMrHiBTr7fWAzDFlktIF9WCy1NslFclOW0EaKFPGXiRTSOt4CxewaGuSrV8uFl0Ll0tJAEhFWRDQnw==; AWSALBCORS=F4L/Q9Nd1UyoyPIMA7c3ovVGi4EmM6aCgjUF3ao7eMq6d8WH125z3bJB9F0BO+IJJvYjAR+7waBQbLAImkavdmsemAt4+wR0DHst58O1+VHyUWYNVMrHiBTr7fWAzDFlktIF9WCy1NslFclOW0EaKFPGXiRTSOt4CxewaGuSrV8uFl0Ll0tJAEhFWRDQnw==; AWSALB=1WoOZQAJedJp5/Q/6XD7OrhTI7FHlfWIRNCEXC4aQcBYR5IASmtzTN1anN0oYa2jUElPyXyHmARJdYy9kUCLL3f4oOXBbPtFXL5jm9f9DZg+9yOf5CY0vF3Wrx9Hm1huj55fgu2aWwmPbweMr1sciBy4tb3aihHPinLwvzf2Zpz9/VuDlezK1r5lrB52Bg==; AWSALBCORS=1WoOZQAJedJp5/Q/6XD7OrhTI7FHlfWIRNCEXC4aQcBYR5IASmtzTN1anN0oYa2jUElPyXyHmARJdYy9kUCLL3f4oOXBbPtFXL5jm9f9DZg+9yOf5CY0vF3Wrx9Hm1huj55fgu2aWwmPbweMr1sciBy4tb3aihHPinLwvzf2Zpz9/VuDlezK1r5lrB52Bg=='
          }
        });

        console.log('In Main and got calendar events response', response.data);

        // Send success response with the data
        event.reply("message-from-main", {
          type: "getCalendarEventsFromTickTickResult",
          success: true,
          data: response.data,
          error: null
        });

      } catch (error) {
        console.error('Error fetching calendar events:', error);
        // Send error response
        event.reply("message-from-main", {
          type: "getCalendarEventsFromTickTickResult",
          success: false,
          data: null,
          error: error.message
        });
      }
      break;

    case 'settingsUpdated':
      try {
        const {revClockSettings, focusTimeSettings, inspirationSettings} = message?.payload
        mainWindow?.setOpacity(revClockSettings?.opacity);
       
      } catch (error) {
        console.error(error, "!!!error!!! With Settings Update");
      }
      break; 
    
    case 'closeSettings':
      try {
          mainWindow?.setSize(WINDOW_WIDTH, WINDOW_HEIGHT, true);
      } catch (error) {
        console.error(error, "!!!error!!! With Settings Close");
      }
      break;
    case 'openSettings':
      try {
          mainWindow?.setSize(MAXIMIZED_WINDOW_WIDTH, WINDOW_HEIGHT, true);
      } catch (error) {
        console.error(error, "!!!error!!! With Settings Open");
      }
      break;
  }
});


