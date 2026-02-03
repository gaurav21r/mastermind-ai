// At the top of your main process file
const dialog = require("electron").dialog;

process.on("uncaughtException", (error, origin) => {
  console.error("UNCAUGHT EXCEPTION:", error, "Origin:", origin);
  dialog.showErrorBox(
    "Application Error (Uncaught Exception)",
    `An unexpected error occurred: ${error?.message || error}`
  );
  // Optionally quit: app.quit();
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("UNHANDLED REJECTION:", reason, "Promise:", promise);
  dialog.showErrorBox(
    "Application Error (Unhandled Rejection)",
    `An unexpected error occurred: ${reason?.message || reason}`
  );
  // Optionally quit: app.quit();
});
