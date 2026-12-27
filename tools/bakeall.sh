#!/bin/bash
# parallel bake: bash tools/bakeall.sh
cd "$(dirname "$0")"; export NOPACK=1; b() { for p in "$@"; do node bake.mjs $p > /tmp/bake_${p%%,*}.log 2>&1 & done; wait; }
b "face,eyes" "arms" "hat" "turnout"; b "teeM,teeF" "teeHM,shirtHM" "shirtM,shirtF" "jacketF,jacketM"; b "jacketHF,hoodieK" "hoodieM,hoodieF" "medicM,medicF" "policeM,policeF"
b "hair_short,hair_buzz,hair_bald,hair_beard" "hair_swept,hair_bun" "hair_curly,hair_lowbun" "hair_pony"; b "hair_long" "hair_bob" "engine" "sedan,suv,van,ambulance"; b "sofa,armchair,bed,hydrant,cot,medbag,boat,bush,rock,dog,skiff,baby,teddy"
NOPACK= node bake.mjs pack
