// AI Facial Expression Challenge - App Component
import { Game } from "./components/Game.js";

export class App {
  constructor(mountNode) {
    this.mountNode = mountNode;
    this.init();
  }

  init() {
    this.mountNode.innerHTML = `
      <main class="app-wrapper" id="game-app-root">
        <div id="game-view-container"></div>
      </main>
    `;

    const viewContainer = this.mountNode.querySelector("#game-view-container");
    new Game(viewContainer);
  }
}
