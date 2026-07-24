import { GameConfig } from "../config/GameConfig.js";
import { Season } from "../models/Season.js";
import { EventType } from "../types/enums.js";
import { EngineState } from "./EngineState.js";
import { WorldGenerator } from "../services/WorldGenerator.js";
import { CalendarGenerator } from "../services/CalendarGenerator.js";

export class Engine {
  constructor(config = GameConfig, worldGenerator = new WorldGenerator(config), calendarGenerator = new CalendarGenerator()) { this.config = config; this.worldGenerator = worldGenerator; this.calendarGenerator = calendarGenerator; this.state = new EngineState({ season: new Season({ year: config.startYear }) }); this.listeners = new Set(); }
  newGame(worldOptions = {}) { const world = this.worldGenerator.generate(worldOptions); const season = new Season({ year: this.config.startYear, started: true }); const calendar = this.calendarGenerator.createLeague({ seasonYear: season.year, clubIds: world.clubs.map((club) => club.id), startWeek: this.config.calendar.leagueStartWeek, doubleRoundRobin: this.config.calendar.doubleRoundRobin }); this.state = new EngineState({ season, clubs: world.clubs, players: world.players, competitions: [calendar.competition], matches: calendar.matches }); this.#record(EventType.GAME_CREATED, { year: season.year, seed: world.seed }); this.#record(EventType.CALENDAR_GENERATED, { competitionId: calendar.competition.id, matchCount: calendar.matches.length }); return this.state; }
  nextDay() { const season = this.state.season; season.currentDay += 1; if (season.currentDay > 7) return this.nextWeek(); this.#record(EventType.DAY_ADVANCED, { day: season.currentDay, week: season.currentWeek }); return season; }
  nextWeek() { const season = this.state.season; season.currentDay = 1; season.currentWeek += 1; if (season.currentWeek > this.config.seasonWeeks) return this.nextSeason(); this.#record(EventType.WEEK_ADVANCED, { week: season.currentWeek }); return season; }
  nextSeason() { const previousYear = this.state.season.year; this.state.season = new Season({ year: previousYear + 1, started: true }); this.#record(EventType.SEASON_ADVANCED, { previousYear, year: this.state.season.year }); return this.state.season; }
  restoreState(state) { this.state = state instanceof EngineState ? state : new EngineState(state); return this.state; }
  subscribe(listener) { this.listeners.add(listener); return () => this.listeners.delete(listener); }
  #record(type, payload = {}) { const event = { id: crypto.randomUUID(), type, payload, occurredAt: new Date().toISOString() }; this.state.events.push(event); this.listeners.forEach((listener) => listener(event, this.state)); }
}
