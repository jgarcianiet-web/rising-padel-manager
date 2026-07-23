/** Repeatable pseudo-random generator: the same seed always produces the same world. */
export class SeededRandom {
  constructor(seed = Date.now()) { this.state = SeededRandom.hash(String(seed)); }

  static hash(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) hash = Math.imul(hash ^ value.charCodeAt(index), 16777619);
    return hash >>> 0;
  }

  next() { this.state = (this.state + 0x6D2B79F5) >>> 0; let value = this.state; value = Math.imul(value ^ (value >>> 15), value | 1); value ^= value + Math.imul(value ^ (value >>> 7), value | 61); return ((value ^ (value >>> 14)) >>> 0) / 4294967296; }
  integer(min, max) { return Math.floor(this.next() * (max - min + 1)) + min; }
  pick(values) { return values[this.integer(0, values.length - 1)]; }
}
