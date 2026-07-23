import { Season } from "../models/Season.js";
export class EngineState {
  constructor(data = {}) { this.players = [...(data.players ?? [])]; this.clubs = [...(data.clubs ?? [])]; this.competitions = [...(data.competitions ?? [])]; this.matches = [...(data.matches ?? [])]; this.events = [...(data.events ?? [])]; this.season = data.season instanceof Season ? data.season : new Season(data.season); }
}
