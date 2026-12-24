// Everyone in the game. All names, faces and outfits are original.
const FD = { body: 'turnout', top: '#b08a4c', pants: '#a88347', shoes: '#1d1b1a', hat: 'helmet', gloves: 1, gloveCol: '#a9773a', collarUp: 1, reflect: 1, boots: 1, waist: .74, pantHem: .06 };
const PD = { body: 'police', top: '#2c3c63', pants: '#20283c', shoes: '#0e0f12', reflect: 1, waist: 1.0 };
const EM = { body: 'medic', top: '#1f5f78', pants: '#1c2734', shoes: '#121416', gloves: 1, gloveCol: '#2f77bd', reflect: 1 };
export const CAST = {
  ruiz: { ...FD, name: 'Ruiz', head: 'm2', skin: '#b9805a', hatCol: '#c3181d', hairCol: '#1d130d', stubble: 1, num: '4', seed: 1 },
  okafor: { ...FD, name: 'Okafor', head: 'm', skin: '#6a4430', hatCol: '#191919', hairCol: '#0e0a08', num: '4', seed: 2, eye: '#3a2415' },
  tran: { ...EM, name: 'Tran', head: 'f', skin: '#dba983', hair: 'bun', hat: 0, hairCol: '#17110f', seed: 3 },
  bell: { ...EM, name: 'Bell', head: 'm', skin: '#e0ab8a', hair: 'short', hairCol: '#7a4a26', seed: 4, stubble: .7, eye: '#4a6b7a' },
  hale: { ...PD, name: 'Hale', head: 'm', skin: '#8a5a3e', hat: 'pcap', hatCol: '#1b2540', hairCol: '#120c0a', seed: 5, gloves: 0 },
  reyes: { ...PD, name: 'Reyes', head: 'f', skin: '#c58e68', hair: 'bun', hairCol: '#20140e', seed: 6 },
  marcus: { body: 'casualM', head: 'm2', skin: '#d79f7c', hair: 'swept', hairCol: '#5a3a22', top: '#7d8f9c', pants: '#34435c', stubble: 1, blood: [.10, .60, .11], cut: 1, seed: 7, name: 'Marcus' },
  dana: { body: 'casualF', head: 'f', skin: '#8d5b41', hair: 'long', hairCol: '#1b110c', top: '#a63f4e', pants: '#2b2f3a', seed: 8, name: 'Dana' },
  walter: { body: 'heavy', head: 'old', skin: '#dca888', hair: 'bald', beard: 1, hairCol: '#b9b4aa', top: '#6f8a6a', pants: '#5a4c3e', seed: 9, soot: 1, name: 'Walter' },
  june: { body: 'casualF', head: 'f', skin: '#e2b392', hair: 'long', hairCol: '#a9743d', top: '#56739a', pants: '#3f3a44', seed: 10, soot: 1, name: 'June', eye: '#567a5a' },
  thief: { body: 'hoodie', head: 'm', skin: '#d6a07e', hat: 'beanie', hatCol: '#3a3d36', hairCol: '#33241a', top: '#2f332f', pants: '#23262b', shoes: '#8c2f24', stubble: 1, seed: 11, name: 'Suspect' },
  dock: { body: 'heavy', head: 'm2', skin: '#9c6a4a', hair: 'buzz', beard: 1, hairCol: '#1c130e', top: '#c06a2c', pants: '#2f3946', seed: 12, name: 'Otis', dirty: 1 },
  cook: { body: 'heavy', head: 'm', skin: '#c99470', hair: 'short', hairCol: '#1d1512', top: '#e6e0d4', pants: '#3b3f47', apron: '#8f3b30', seed: 13, crowd: 1 },
  c1: { body: 'hoodie', head: 'm', skin: '#7a4e36', hair: 'buzz', hairCol: '#100b09', top: '#a8842c', pants: '#2d3a52', seed: 14, crowd: 1, print: '#efe6cf' },
  c2: { body: 'casualF', head: 'f', skin: '#e6b999', hair: 'bun', hairCol: '#6b3a20', top: '#c9b48c', pants: '#454e63', seed: 15, crowd: 1, eye: '#4b6f86' },
  c3: { body: 'casualM', head: 'old', skin: '#c08a66', hair: 'bald', hairCol: '#8f8b84', top: '#8c4a3c', pants: '#54503f', seed: 16, crowd: 1, plaid: 1 },
  c4: { body: 'casualM', head: 'm', skin: '#e3ae8c', hair: 'swept', hairCol: '#b98a4c', top: '#e8e4da', pants: '#6b5b46', stripe: 'rgba(40,80,120,.7)', seed: 17, crowd: 1, eye: '#4b6f86' },
};
