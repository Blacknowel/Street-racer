import { Game } from "./game.js";
import { UI } from "./ui.js";

const ui = new UI();
const game = new Game(document.querySelector("#game-canvas"), ui);
ui.attach(game);
game.start();
