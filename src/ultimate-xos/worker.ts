// Runs the game and the bot, which are Rust compiled to WebAssembly, away from the page so
// that it never freezes. Built from `web/` in the ultimate-xos-rust repository.
import engineUrl from './engine.wasm?url';
import weightsUrl from './weights.bin?url';

export interface Request {
  id: number;
  /** Every move so far. Cells are numbered 0-80, left to right then top to bottom. */
  moves: number[];
  /** If set, the bot then plays a move, after this many steps of search */
  steps?: number;
  /** Let the bot vary its choice, so that games differ */
  vary?: boolean;
}

export interface Reply {
  id: number;
  moves: number[];
  /** Laid out as in `web/src/lib.rs` */
  state: Uint8Array;
}

interface Engine {
  memory: WebAssembly.Memory;
  allocate(size: number): number;
  load_network(pointer: number, size: number): number;
  new_game(): void;
  play(cell: number): number;
  choose_move(steps: number, vary: number, seed: number): number;
  state(): number;
}

const STATE_SIZE = 173;

async function fetchBytes(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url}: ${response.status}`);
  return response.arrayBuffer();
}

async function load(): Promise<Engine> {
  const [code, weights] = await Promise.all([fetchBytes(engineUrl), fetchBytes(weightsUrl)]);
  const { instance } = await WebAssembly.instantiate(code, {});
  const engine = instance.exports as unknown as Engine;
  const pointer = engine.allocate(weights.byteLength);
  new Uint8Array(engine.memory.buffer).set(new Uint8Array(weights), pointer);
  if (!engine.load_network(pointer, weights.byteLength)) {
    throw new Error("The weights don't fit the network");
  }
  return engine;
}

const loading = load();

// An error here reaches the page through the worker's `error` event
addEventListener('message', async ({ data }: MessageEvent<Request>) => {
  let engine: Engine;
  try {
    engine = await loading;
  } catch (error) {
    setTimeout(() => {
      throw error;
    });
    return;
  }
  const moves = [...data.moves];
  engine.new_game();
  for (const cell of moves) engine.play(cell);
  if (data.steps) {
    const seed = Math.floor(Math.random() * 2 ** 32);
    const cell = engine.choose_move(data.steps, data.vary ? 1 : 0, seed);
    engine.play(cell);
    moves.push(cell);
  }
  const start = engine.state();
  const state = new Uint8Array(engine.memory.buffer).slice(start, start + STATE_SIZE);
  postMessage({ id: data.id, moves, state } satisfies Reply);
});
