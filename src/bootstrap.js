import { Engine } from "./engine/Engine.js";
import { GameService } from "./services/GameService.js";
import * as PhaseOneSystems from "./game/PhaseOneSystems.js";
import * as MatchTactics from "./game/MatchTactics.js";

// Keeps the existing UI untouched while making the engine available for incremental integration.
const gameService = new GameService(new Engine());
window.RisingPadelEngine = gameService;
window.RPMPhaseOne = PhaseOneSystems;
window.RPMMatchTactics = MatchTactics;
window.dispatchEvent(new CustomEvent("rising-padel-engine-ready", { detail: gameService }));
