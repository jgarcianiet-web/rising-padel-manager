import { Club } from "../models/Club.js";
import { Competition } from "../models/Competition.js";
import { Match } from "../models/Match.js";
import { Player } from "../models/Player.js";
import { Season } from "../models/Season.js";
import { EngineState } from "../engine/EngineState.js";

export const ENGINE_STATE_VERSION = 1;

export function serializeState(state) {
  return JSON.stringify({
    version: ENGINE_STATE_VERSION,
    players: state.players,
    clubs: state.clubs,
    competitions: state.competitions,
    matches: state.matches,
    events: state.events,
    season: state.season,
  });
}

export function deserializeState(serializedState) {
  const raw = typeof serializedState === "string" ? JSON.parse(serializedState) : serializedState;
  if (raw.version !== ENGINE_STATE_VERSION) throw new Error(`Unsupported save version: ${raw.version}`);
  return new EngineState({
    players: raw.players.map((player) => new Player(player)),
    clubs: raw.clubs.map((club) => new Club(club)),
    competitions: raw.competitions.map((competition) => new Competition(competition)),
    matches: raw.matches.map((match) => new Match(match)),
    events: raw.events,
    season: new Season(raw.season),
  });
}
