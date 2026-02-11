import { app, BrowserWindow } from "electron";
import path from "path";
// import { isDev } from "./util";

app.on("ready", () => {
  const mainWindow = new BrowserWindow();
  if (process.env.NODE_ENV === "development") {
    mainWindow.loadURL("http://localhost:5123");
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), "/dist/index.html"));
  }
});
