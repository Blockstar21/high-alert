// Where hair starts. One set of lines, read by the sculpting tools, the painted skin and the strands, so the roots always meet the skin.
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) };
// height of the line around the head, from the middle of the forehead (0) past the ear (about 97) to the nape (180)
const LINE = {
  pulled: [[0, .0660], [10, .0685], [22, .0695], [34, .0655], [45, .0560], [55, .0430], [65, .0290], [73, .0130], [79, .0040], [85, .0190], [91, .0340], [106, .0330], [118, .0040], [130, -.0340], [150, -.0620], [180, -.0700]],
  buzz: [[0, .0800], [14, .0815], [28, .0860], [40, .0790], [50, .0600], [60, .0440], [69, .0290], [77, .0130], [84, .0060], [91, .0330], [106, .0320], [118, .0020], [130, -.0300], [150, -.0520], [180, -.0580]],
  tousled: [[0, .0660], [14, .0690], [28, .0700], [40, .0620], [51, .0470], [62, .0290], [71, .0080], [78, -.0100], [84, .0090], [91, .0330], [106, .0310], [118, .0020], [130, -.0300], [150, -.0520], [180, -.0580]],
  lowbun: [[0, .0540], [10, .0525], [22, .0500], [34, .0470], [46, .0420], [56, .0360], [65, .0270], [72, .0160], [79, .0080], [85, .0200], [91, .0340], [106, .0320], [118, .0000], [130, -.0360], [150, -.0640], [180, -.0720]],
  crop: [[0, .0650], [12, .0690], [26, .0730], [38, .0650], [49, .0490], [60, .0320], [69, .0150], [77, .0010], [84, .0060], [91, .0330], [106, .0320], [118, .0020], [130, -.0300], [150, -.0520], [180, -.0580]],
  full: [[0, .0600], [12, .0620], [26, .0610], [40, .0540], [52, .0420], [62, .0280], [70, .0120], [78, .0020], [84, .0150], [91, .0340], [106, .0320], [118, .0010], [130, -.0350], [150, -.0640], [180, -.0720]],
  bald: [[0, .3000], [52, .3000], [62, .0480], [69, .0180], [77, -.0060], [84, .0060], [91, .0330], [106, .0320], [118, .0020], [130, -.0300], [150, -.0520], [180, -.0580]],
};
const slope = P => P.map((p, i) => i && i < P.length - 1 ? (P[i + 1][1] - P[i - 1][1]) / (P[i + 1][0] - P[i - 1][0]) : 0), SL = new Map();
const at = (P, a) => { if (!SL.has(P)) SL.set(P, slope(P)); const M = SL.get(P); if (a <= P[0][0]) return [P[0][1], 0]; for (let i = 1; i < P.length; i++) if (a <= P[i][0]) { const [a0, y0] = P[i - 1], [a1, y1] = P[i], h = a1 - a0, t = (a - a0) / h, u = t * t, v = u * t; return [y0 * (2 * v - 3 * u + 1) + M[i - 1] * h * (v - 2 * u + t) + y1 * (3 * u - 2 * v) + M[i] * h * (v - u), (y0 * (6 * u - 6 * t) + y1 * (6 * t - 6 * u)) / h + M[i - 1] * (3 * u - 4 * t + 1) + M[i] * (3 * u - 2 * t)] } return [P[P.length - 1][1], 0] };
const az = (x, z) => Math.atan2(Math.abs(x), z) * 57.29578;
const CHEEK = [[0, -.0405], [10, -.0410], [20, -.0425], [30, -.0405], [42, -.0340], [54, -.0230], [66, -.0080], [75, .0080], [82, .0260], [90, .0400]];
// metres inside the hair (positive) or out on the skin (negative), measured from the middle of the head
export function edge(cut, x, y, z) {
  if (cut === 'beard') { const a = az(x, z), [Y, k] = at(CHEEK, a), up = (Y - y) / Math.hypot(1, k / .0012), ax = Math.abs(x); const lips = (Math.hypot(ax / .0235, (y + .0590) / .0092) - 1) * .011, neck = y + .121 - Math.max(0, .05 - z) * .55, back = (86 - a) * .0011; return Math.min(z > .03 ? up : up, lips, neck, back) }
  if (cut === 'bald') { const top = .046 + .012 * Math.max(0, -z) / .09 - y; return Math.min(top, edge('bald0', x, y, z)) }
  const L = LINE[cut === 'bald0' ? 'bald' : cut]; if (!L) return 1; const [Y, k] = at(L, az(x, z)); const A = az(x, z), wob = A < 75 ? .0011 * Math.sin(A * .52 + (x > 0 ? 1.7 : 0)) + .0008 * Math.sin(A * 1.13 + (x > 0 ? 0 : 2.1)) : .0010 * Math.sin(A * .4 + x * 9); return (y - Y - wob * ss(2, 12, A)) / Math.hypot(1, k / .0014) }
export { ss };
