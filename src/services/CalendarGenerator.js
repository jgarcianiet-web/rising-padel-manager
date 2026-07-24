import { Competition } from "../models/Competition.js";
import { Match } from "../models/Match.js";
import { CompetitionType } from "../types/enums.js";

const BYE = "__BYE__";

/** Creates an evenly balanced round-robin league through the circle method. */
export class CalendarGenerator {
  createLeague({ seasonYear, clubIds, startWeek = 1, doubleRoundRobin = true, name = "Liga Rising Pádel" }) {
    if (clubIds.length < 2) throw new Error("A league requires at least two clubs.");
    const competitionId = `league-${seasonYear}`;
    const rounds = this.#createRounds(clubIds);
    const matches = this.#createMatches(competitionId, rounds, startWeek, false);
    if (doubleRoundRobin) matches.push(...this.#createMatches(competitionId, rounds, startWeek + rounds.length, true));
    const endWeek = Math.max(...matches.map((match) => match.week));
    return { competition: new Competition({ id: competitionId, name, type: CompetitionType.LEAGUE, seasonYear, startWeek, endWeek, clubIds }), matches };
  }

  #createRounds(clubIds) {
    const rotation = [...clubIds]; if (rotation.length % 2 !== 0) rotation.push(BYE);
    const rounds = [];
    for (let round = 0; round < rotation.length - 1; round += 1) {
      rounds.push(Array.from({ length: rotation.length / 2 }, (_, index) => [rotation[index], rotation[rotation.length - 1 - index]]).filter(([home, away]) => home !== BYE && away !== BYE));
      rotation.splice(1, 0, rotation.pop());
    }
    return rounds;
  }

  #createMatches(competitionId, rounds, startWeek, reverse) {
    return rounds.flatMap((pairings, roundIndex) => pairings.map(([first, second], pairIndex) => {
      const firstLegSwap = (roundIndex + pairIndex) % 2 === 1;
      const swapHome = reverse ? !firstLegSwap : firstLegSwap;
      return new Match({ id: `${competitionId}-r${roundIndex + 1}-${reverse ? "return" : "first"}-${pairIndex + 1}`, competitionId, week: startWeek + roundIndex, round: roundIndex + 1 + (reverse ? rounds.length : 0), homeClubId: swapHome ? second : first, awayClubId: swapHome ? first : second });
    }));
  }
}
