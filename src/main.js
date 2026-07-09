// AI Facial Expression Challenge - Entry Point
import "./assets/css/style.css";
import { App } from "./App.js";

document.addEventListener("DOMContentLoaded", () => {
  const mountNode = document.querySelector("#app");
  if (mountNode) {
    new App(mountNode);
  }
});
