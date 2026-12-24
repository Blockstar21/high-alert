#!/bin/bash
# parallel bake: bash tools/bakeall.sh
cd "$(dirname "$0")"; export NOPACK=1
for p in "casualM,hoodie,casualF" "heavy,police,medic" "turnout,engine" "head,eyes,hair,hand" "sedan,suv,van,ambulance,sofa,armchair,bed,hydrant,cot,medbag,boat,bush,rock" "dog,skiff,baby,teddy"; do node bake.mjs "$p" > /tmp/bake_${p%%,*}.log 2>&1 & done; wait; NOPACK= node bake.mjs pack
