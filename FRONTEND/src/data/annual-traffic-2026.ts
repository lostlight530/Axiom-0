// Public Path B projection only; normalized per repository, metric and window.
// These 35 rows describe seven screenshot-axis-verified, non-overlapping windows.
type Counts = [number, number, number, number];
type StrictRow = [string, string, string, ...Counts];
export const strictRows: StrictRow[] = [
  ["2026-09-19","2026-10-02","Axiom-0",1700,450,10,10],
  ["2026-09-19","2026-10-02","agent-foundations",1330,470,10,10],
  ["2026-09-19","2026-10-02","reflective-continuum",1790,470,7,7],
  ["2026-09-19","2026-10-02","welcome-to-github",2570,700,8,8],
  ["2026-09-19","2026-10-02","zero-entropy-lab",2000,650,10,10],
  ["2026-10-03","2026-10-16","Axiom-0",1840,500,30,30],
  ["2026-10-03","2026-10-16","agent-foundations",1760,600,10,10],
  ["2026-10-03","2026-10-16","reflective-continuum",2170,520,6,6],
  ["2026-10-03","2026-10-16","welcome-to-github",2530,720,6,6],
  ["2026-10-03","2026-10-16","zero-entropy-lab",2470,660,8,7],
  ["2026-10-17","2026-10-30","Axiom-0",1730,380,4,4],
  ["2026-10-17","2026-10-30","agent-foundations",1550,460,6,6],
  ["2026-10-17","2026-10-30","reflective-continuum",1710,400,4,4],
  ["2026-10-17","2026-10-30","welcome-to-github",2530,560,5,4],
  ["2026-10-17","2026-10-30","zero-entropy-lab",2470,480,7,7],
  ["2026-10-31","2026-11-13","Axiom-0",2370,450,7,7],
  ["2026-10-31","2026-11-13","agent-foundations",1810,470,10,10],
  ["2026-10-31","2026-11-13","reflective-continuum",2210,480,10,10],
  ["2026-10-31","2026-11-13","welcome-to-github",3520,570,5,5],
  ["2026-10-31","2026-11-13","zero-entropy-lab",3800,650,4,4],
  ["2026-11-14","2026-11-27","Axiom-0",1960,480,30,4],
  ["2026-11-14","2026-11-27","agent-foundations",1790,550,30,4],
  ["2026-11-14","2026-11-27","reflective-continuum",1690,460,20,3],
  ["2026-11-14","2026-11-27","welcome-to-github",2870,570,60,6],
  ["2026-11-14","2026-11-27","zero-entropy-lab",3100,640,30,5],
  ["2026-11-28","2026-12-11","zero-entropy-lab",2250,530,20,20],
  ["2026-11-28","2026-12-11","welcome-to-github",2410,540,30,20],
  ["2026-11-28","2026-12-11","Axiom-0",1540,360,20,20],
  ["2026-11-28","2026-12-11","agent-foundations",1080,340,20,10],
  ["2026-11-28","2026-12-11","reflective-continuum",1570,410,10,10],
  ["2026-12-12","2026-12-25","Axiom-0",1260,360,10,8],
  ["2026-12-12","2026-12-25","agent-foundations",1040,380,3,3],
  ["2026-12-12","2026-12-25","reflective-continuum",1150,330,1,1],
  ["2026-12-12","2026-12-25","welcome-to-github",1960,510,10,10],
  ["2026-12-12","2026-12-25","zero-entropy-lab",2170,500,8,8],
];
const add = (a: Counts, b: Counts): Counts => [a[0]+b[0], a[1]+b[1], a[2]+b[2], a[3]+b[3]];
const zero = (): Counts => [0, 0, 0, 0];
export const strictTotal = strictRows.reduce((sum, row) => add(sum, [row[3],row[4],row[5],row[6]]), zero());
export const byWindow = Object.entries(strictRows.reduce<Record<string, Counts>>((out, row) => {
  const key = row[0].slice(5) + " – " + row[1].slice(5);
  out[key] = add(out[key] ?? zero(), [row[3],row[4],row[5],row[6]]);
  return out;
}, {}));
export const byRepository = Object.entries(strictRows.reduce<Record<string, Counts>>((out, row) => {
  out[row[2]] = add(out[row[2]] ?? zero(), [row[3],row[4],row[5],row[6]]);
  return out;
}, {}));
// Different retained baseline from the historical 08/31 exhibit; not a continuation of its rows.
export const carriedForward: Counts = [48000, 12390, 11471, 941];
export const earlyWindows: Counts[] = [[3620,840,29,29],[6880,1670,27,26]];
export const annualTotal = add(earlyWindows.reduce(add, carriedForward), strictTotal);

