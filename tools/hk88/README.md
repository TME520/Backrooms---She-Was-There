# Hong Kong pedestrians · 0.6.14 r88

Alina and Wong have 24 profiles each. The game loads the optional Walk model from a local Walk88.js beside index.html for another 24. A missing Walk file leaves 48 available profiles. The Humanoit models still supply shopkeepers. Population settings and the F3 performance overlay remain available.

The checked-in people88.js is the browser bundle. To rebuild from the repository root with Three.js 0.170.0 and esbuild installed, run

    esbuild tools/hk88/people.js --bundle --minify --outfile=people88.js

To restore the private test configuration, copy the licensed Walk88.js from the r88 source archive into the project root before packaging. Alternatively, with Pillow and the licensed optimized Walk-20k.glb in the project root, run

    python3 tools/hk88/pack.py Walk-20k

The same packer accepts Alina-r82 and Wong-20k as arguments for the respective optimized GLBs. It strips unused tracks and downsizes the diffuse textures. Do not distribute Walk assets without appropriate rights.

Run the animation smoke test with Node 20 or later

    node tests/hk88.cjs

The test checks profile coverage, finite bone transforms and movement for every pedestrian. It uses the actual geometry and animation data with a stub image decoder. It always tests the public configuration and additionally tests the full set when Walk88.js is present.
