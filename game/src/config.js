// Twin Teahouse — level table and tuning.
//
// Every level is painted twice by draw.js: once as the "left" picture and
// once as the "right" picture. The right picture flips exactly the details
// listed here, so a difference's centre below is the spot a click must land
// near (in either picture) to count as found. Coordinates are in scene
// space: each picture is 560 x 500.

export const VIEW = {
  width: 1280,
  height: 720,
  panelY: 118,
  panelW: 560,
  panelH: 500,
  leftX: 48,
  rightX: 672,
};

export const RULES = {
  secondsPerLevel: 240,
  pointsPerFind: 100,
  streakBonus: 25,
  wrongPenaltySeconds: 8,
  wrongPenaltyPoints: 30,
  hintsPerLevel: 3,
  hintPenaltyPoints: 40,
  timeBonusPerSecond: 2,
  clickSlack: 10,
};

export const LEVELS = [
  {
    id: "teahouse",
    name: "The Twin Teahouse",
    short: "Teahouse",
    tagline: "Two cups of tea, eight quiet lies.",
    accent: "#ffb454",
    diffs: [
      { x: 92, y: 96, r: 44, label: "the lantern changed colour" },
      { x: 452, y: 92, r: 42, label: "the moon lost a bite" },
      { x: 212, y: 196, r: 34, label: "a cup vanished from the shelf" },
      { x: 318, y: 128, r: 40, label: "the scroll says a different word" },
      { x: 512, y: 216, r: 36, label: "the clock tells another time" },
      { x: 292, y: 368, r: 46, label: "the teapot changed its glaze" },
      { x: 132, y: 404, r: 48, label: "the cat gained a bow" },
      { x: 492, y: 404, r: 46, label: "the plant bloomed pink" },
    ],
  },
  {
    id: "harbor",
    name: "Harbor at First Light",
    short: "Harbor",
    tagline: "The fleet sails at dawn — check every flag.",
    accent: "#6fd3e7",
    diffs: [
      { x: 104, y: 88, r: 46, label: "the sun hid behind a cloud" },
      { x: 475, y: 214, r: 52, label: "the lighthouse repainted its stripes" },
      { x: 252, y: 250, r: 52, label: "the big sail swapped its emblem" },
      { x: 368, y: 96, r: 40, label: "one more gull joined the flock" },
      { x: 150, y: 330, r: 40, label: "the little boat changed its flag" },
      { x: 420, y: 372, r: 42, label: "a barrel rolled away" },
      { x: 316, y: 428, r: 40, label: "the buoy changed colour" },
      { x: 60, y: 210, r: 42, label: "the far peak lost its snow" },
    ],
  },
  {
    id: "observatory",
    name: "The Observatory Garden",
    short: "Observatory",
    tagline: "Count the stars twice. Then count again.",
    accent: "#c9a7ff",
    diffs: [
      { x: 452, y: 86, r: 50, label: "Saturn found its ring" },
      { x: 120, y: 92, r: 46, label: "a comet streaked past" },
      { x: 286, y: 120, r: 44, label: "the constellation grew a star" },
      { x: 180, y: 320, r: 56, label: "the telescope changed colour" },
      { x: 420, y: 330, r: 52, label: "the tent door opened" },
      { x: 84, y: 300, r: 52, label: "the apple tree fruited" },
      { x: 330, y: 424, r: 46, label: "the owl opened its eyes" },
      { x: 500, y: 430, r: 42, label: "the firefly jar filled up" },
    ],
  },
];

export function totalDifferences() {
  return LEVELS.reduce((sum, level) => sum + level.diffs.length, 0);
}

export function levelStars(mistakes, hintsUsed, secondsLeft) {
  let stars = 3;
  if (mistakes >= 2 || hintsUsed >= 2) stars -= 1;
  if (mistakes >= 5 || hintsUsed >= 3 || secondsLeft < 30) stars -= 1;
  return Math.max(1, stars);
}
