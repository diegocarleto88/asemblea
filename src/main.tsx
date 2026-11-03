import { Capacitor } from "@capacitor/core";
import { SplashScreen } from "@capacitor/splash-screen";
import { StatusBar, Style } from "@capacitor/status-bar";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./index.css";

if (Capacitor.isNativePlatform()) {
  void StatusBar.setOverlaysWebView({ overlay: false });
  void StatusBar.setBackgroundColor({ color: "#4e1e28" });
  void StatusBar.setStyle({ style: Style.Light });
  void SplashScreen.hide();
}

const root = document.getElementById("root");
if (!root) throw new Error("root ausente");

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
