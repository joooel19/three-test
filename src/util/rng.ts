export class RNG {
  private state: number;

  constructor(seed = 1337) {
    this.state = seed >>> 0;
  }

  private next(): number {
    this.state = (this.state + 0x6d_2b_79_f5) >>> 0;
    let { state } = this;
    state = Math.imul(state ^ (state >>> 15), state | 1);
    state ^= state + Math.imul(state ^ (state >>> 7), state | 61);
    return ((state ^ (state >>> 14)) >>> 0) / 4_294_967_296;
  }

  public random(): number {
    return this.next();
  }

  public float(min: number, max: number): number {
    return min + this.random() * (max - min);
  }

  public int(max: number): number {
    return Math.floor(this.random() * max);
  }
}

export const rng = new RNG(1337);
