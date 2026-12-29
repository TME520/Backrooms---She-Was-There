# Hong Kong pedestrians · 0.6.14 r88

Alina, Wong and Walk each have 24 profiles. The game loads all 72 profiles from the three bundled model files beside index.html. A missing Walk file leaves 48 available profiles. Since r89, seven Alina and Wong variants serve HK and Canyon shops. Their dialogue portraits are in sellers89.webp. Population settings and the F3 performance overlay remain available.

The checked-in people88.js is the browser bundle. To rebuild from the repository root with Three.js 0.170.0 and esbuild installed, run

    esbuild tools/hk88/people.js --bundle --minify --outfile=people88.js

Walk88.js contains the optimized game asset under its own license (see CREDITS-r88.txt). To rebuild it with Pillow and a licensed local copy of Walk-20k.glb, run

    python3 tools/hk88/pack.py Walk-20k

The same packer accepts Alina-r82 and Wong-20k as arguments for the respective optimized GLBs. It strips unused tracks and downsizes the diffuse textures. Do not distribute Walk assets without appropriate rights.

Run the animation smoke test with Node 20 or later

    node tests/hk88.cjs

The test checks profile coverage, finite bone transforms and movement for every pedestrian. It uses the actual geometry and animation data with a stub image decoder. It always tests the two-model fallback and additionally tests the full set when Walk88.js is present.
