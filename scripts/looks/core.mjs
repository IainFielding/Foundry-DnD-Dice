/** What moves on the sets for the core rulebooks and the starter set, by set. index.mjs says how they're written. */
export const CORE = {
  /* ---- Player's Handbook ---- */
  arcane: /* glsl */`
    // A circle of power turning round each number, deep inside the die, over a core of raw magic
    vec3 deep = dndNoise((dndDeep(26.0) / 30.0) + (vec3(0.3, 0.4, -0.2) * time * 0.25));
    float core = dndCore(46.0);
    paint = mix(#0c0838, #2a1c8c, deep.x) + (#3a6cff * core * 0.5);
    float r = length(q) * 30.0, a = atan(q.y, q.x);
    float turning = a + (time * 0.25);
    float ring = max(dndLine(r - 25.5, 0.45), dndLine(r - 34.5, 0.45));
    // Marks between its two rings, each its own shape
    float place = turning * 18.0 / 6.2832, which = floor(place);
    vec3 own = dndHash(vec3(mod(which, 18.0), side.xy * 9.0));
    vec2 at = vec2((fract(place) - 0.5) * 9.0, r - 30.0);
    float mark = dndLine(at.x - ((own.x - 0.5) * 3.0), 0.55) * step(abs(at.y), 3.0);
    mark = max(mark, dndLine(at.y - ((own.y - 0.5) * 5.0) - (at.x * (own.z - 0.5) * 2.0), 0.55) * step(abs(at.x), 2.6));
    float star = abs(mod((a - (time * 0.15)) * 7.0 / 6.2832, 1.0) - 0.5);
    float rays = dndLine((star * r * 0.9) - ((r - 34.5) * 0.35), 0.4) * step(34.5, r) * step(r, 52.0);
    float lit = max(max(ring, mark * (0.6 + (0.4 * sin((time * 1.6) + (own.z * 40.0))))), rays * 0.8);
    paint = mix(paint, #aee2ff, lit);
    shine = (#58a8ff * lit * 0.8) + (#3048ff * core * 0.35);
    rim = #4c9cff;
    glow = (#58a8ff * lit * 0.55) + (#3048ff * core * 0.16);`,
  primal: /* glsl */`
    // Oak leaves turning as they fall through a forest, near ones and far ones
    float light = dndCloud(vec3(spot / 34.0, (time * 0.05) + (side.x * 9.0))).x;
    paint = mix(#0c2414, #2f6a2c, smoothstep(0.25, 0.75, light));
    vec3 which;
    vec2 far = dndPlace(spot + (side.xy * 90.0) + vec2(time * 1.2, time * 2.4), 17.0, which);
    paint = mix(paint, mix(#1c4a22, #4c8030, which.x), dndIcon(@oak-leaf, dndTurn(far, (which.y * 6.28) + (time * 0.25))) * 0.8);
    vec2 near = dndPlace(spot + (side.yz * 90.0) + vec2(time * 2.4, time * 5.0), 30.0, which);
    near.x += sin((time * 0.9) + (which.z * 6.28)) * 0.08;
    float leaf = dndIcon(@oak-leaf, dndTurn(near, (which.y * 6.28) + sin((time * 0.7) + (which.z * 9.0))));
    paint = mix(paint, mix(#d98a1e, #a8c83c, which.z), leaf);
    shine = #ffc040 * leaf * 0.06;`,
  divine: /* glsl */`
    // Rays of holy light, turning slowly behind each number
    float r = length(q), a = atan(q.y, q.x) + (time * 0.08);
    float rays = smoothstep(0.35, 0.65, 0.5 + (0.5 * sin(a * 14.0)));
    float fine = smoothstep(0.55, 0.95, 0.5 + (0.5 * sin((a * 28.0) + 1.57 - (time * 0.3))));
    float beat = 0.75 + (0.25 * sin((time * 1.2) + (side.x * 6.0)));
    float fade = 1.0 - smoothstep(0.5, 1.9, r);
    paint = mix(#1c62b0, #5cb0ea, smoothstep(1.8, 0.4, r));
    paint = mix(paint, #ffd45c, rays * mix(0.45, 1.0, fade));
    paint = mix(paint, #fffbe4, fine * rays * fade);
    shine = #ffcf60 * rays * fade * beat * 0.16;
    rim = #ffd878;
    glow = #ffc850 * rays * fade * beat * 0.18;`,

  /* ---- Dungeon Master's Guide ---- */
  greyhawk: /* glsl */`
    // The hex map of the Flanaess, with the shadows of clouds crossing it
    vec2 cell, p = (spot + (side.xy * 200.0)) / 9.5;
    float edge = dndHexes(p, cell) * 9.5;
    // Every other row of hexes is numbered from 57
    vec2 where = cell.x > 40.0 ? cell - 56.5 : cell;
    vec3 land = dndNoise(vec3(where * vec2(0.21, 0.36), 4.0));
    vec3 own = dndHash(vec3(cell, 2.0));
    paint = mix(#e6d28c, #f0e4b0, own.x);
    paint = mix(paint, mix(#4a8a3c, #64a048, own.x), step(0.53, land.x));
    paint = mix(paint, mix(#8c6a40, #a88452, own.x), step(0.60, land.y));
    paint = mix(paint, mix(#2f78b4, #4a94cc, own.x), step(0.60, land.z));
    paint = mix(paint, #4c3818, dndLine(edge, 0.30) * 0.7);
    float cloud = dndCloud(vec3((spot / 30.0) + vec2(time * 0.10, time * 0.04), side.z * 9.0)).x;
    paint *= mix(1.08, 0.55, smoothstep(0.48, 0.62, cloud));`,
  greatwheel: /* glsl */`
    // The Great Wheel: rings of planes, each turning its own way round the Outlands
    float r = length(q) * 30.0, a = (atan(q.y, q.x) / 6.2832) + 0.5;
    float ring = floor((r - 18.0) / 8.0), within = fract((r - 18.0) / 8.0) * 8.0;
    float count = 8.0 + (ring * 4.0);
    float place = (a + (time * 0.012 * (mod(ring, 2.0) < 0.5 ? 1.0 : -1.0)) + (side.x * 3.0)) * count;
    float plane = mod(floor(place), count);
    vec3 own = dndHash(vec3(plane, ring, 8.0));
    // From the Upper Planes' gold and blue to the Lower Planes' reds
    float down = 0.5 + (0.5 * cos((plane / count) * 6.2832));
    vec3 tone = mix(mix(#e8b83c, #48a8e0, own.x), mix(#c83018, #7a1c78, own.x), smoothstep(0.35, 0.65, down));
    float wide = (0.5 - abs(fract(place) - 0.5)) * 6.2832 * max(r, 1.0) / count;
    float inside = smoothstep(0.6, 1.4, min(wide, min(within, 8.0 - within)));
    float lit = pow(0.5 + (0.5 * sin((time * mix(0.6, 1.3, own.y)) + (own.z * 40.0))), 3.0);
    paint = mix(#17122c, tone * mix(0.55, 1.25, lit), inside);
    shine = tone * inside * lit * 0.28;`,
  manythings: /* glsl */`
    // Cards from the Deck of Many Things, tumbling over and over
    paint = mix(#200a40, #4a1c78, dndCloud(vec3(spot / 32.0, (time * 0.08) + (side.x * 9.0))).x);
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0) + vec2(-time * 1.6, time * 3.0), 29.0, which);
    at = dndTurn(at, sin((time * 0.4) + (which.z * 6.28)) * 0.7);
    // Turned edge on and back, to show its other side
    float flip = cos((time * mix(0.7, 1.1, which.x)) + (which.y * 6.28));
    at.x /= max(abs(flip), 0.06);
    float body = smoothstep(1.02, 0.94, max(abs(at.x) / 0.68, abs(at.y) / 0.98));
    float frame = body * smoothstep(0.80, 0.88, max(abs(at.x) / 0.68, abs(at.y) / 0.98));
    float back = max(frame, smoothstep(0.75, 0.9, sin(at.x * 16.0) * sin(at.y * 16.0)));
    float face = dndIcon(which.z < 0.33 ? @moon : which.z < 0.66 ? @death-skull : @lion, at * 1.7);
    vec3 card = flip > 0.0 ? mix(#f6ead0, #5c1450, max(frame, face)) : mix(#8c1c3c, #f0c860, back);
    paint = mix(paint, card * mix(0.65, 1.0, abs(flip)), body);
    shine = #f0c060 * body * pow(abs(flip), 20.0) * 0.14;`,

  /* ---- Monster Manual ---- */
  lairactions: /* glsl */`
    // The floor of a lair. On initiative count 20 it does something about you: light breaks out from under the number, and goes
    // along every crack
    vec3 which;
    float edge = dndTiles((spot + (side.xy * 60.0)) / 15.0, which) * 15.0;
    float rough = dndCloud(vec3(spot / 7.0, which.x * 20.0)).x;
    paint = mix(#241c2c, #6c6078, (rough * 0.65) + (which.y * 0.35));
    paint *= mix(0.6, 1.0, smoothstep(0.3, 2.0, edge));
    float turn = fract((time / 6.5) + (side.x * 0.15)), r = length(q);
    // It goes out as a ring, and cools behind it
    float out_ = (turn * 4.6) - 0.15, lit = smoothstep(out_ + 0.10, out_ - 0.12, r) * exp(-max(out_ - r, 0.0) * 1.35);
    lit *= smoothstep(0.0, 0.05, turn);
    float idle = 0.16 + (0.10 * sin((time * 1.1) + (which.z * 6.28)));
    float crack = smoothstep(1.25, 0.25, edge), hot = crack * max(lit * 1.25, idle);
    paint = mix(paint, #0c0408, crack);
    paint = mix(paint, mix(#c82c10, #ffe068, clamp(hot * 1.1, 0.0, 1.0)), clamp(hot * 1.4, 0.0, 1.0));
    // The stones lift as it goes past, and glow at their edges
    paint += #ff7828 * smoothstep(5.0, 0.6, edge) * lit * 0.45;
    shine = #ff6418 * ((hot * 0.85) + (smoothstep(4.0, 0.6, edge) * lit * 0.25));
    rim = #ff7c24 * (0.35 + (0.9 * lit));
    glow = #ff6414 * hot * 0.6;`,
  hoard: /* glsl */`
    // What it was all for: coins sliding down the pile, with a few gems among them
    vec2 p = spot + (side.xy * 60.0) + vec2(0.0, time * 0.9);
    paint = #2c1804;
    float glint = 0.0;
    for ( int i = 0; i < 4; i++ ) {
      float n = float(i);
      vec3 own;
      // Each layer is nearer, and slides a little faster
      vec2 at = dndPlace(dndTurn(p + vec2(n * 7.3, (n * 4.1) + (time * n * 0.12)), n * 0.9), 11.5, own) / 1.22;
      at = dndTurn(at, -n * 0.9);
      // Most lie tilted, one way or another
      vec2 lean = normalize(own.yz - 0.5 + 0.001);
      float tilt = mix(0.72, 1.0, own.x), along = dot(at, lean);
      vec2 flat_ = at + (lean * along * ((1.0 / tilt) - 1.0));
      float far = length(flat_), here = smoothstep(1.0, 0.95, far);
      float kind = dndHash(vec3(own.xy * 31.0, n)).x;
      vec3 metal = kind < 0.74 ? mix(#b87410, #ffdc58, 0.35 + (own.z * 0.6)) : kind < 0.90 ? mix(#788088, #f4f8fc, 0.35 + (own.z * 0.6)) : mix(#7c3c1c, #f09058, 0.35 + (own.z * 0.6));
      vec3 face = metal * (0.80 + (0.42 * dot(at, vec2(-0.45, 0.75))));
      face = mix(face, metal * 1.35, smoothstep(0.76, 0.80, far));
      face = mix(face, metal * 0.38, smoothstep(0.90, 0.96, far) + (smoothstep(0.05, 0.02, abs(far - 0.75)) * 0.7));
      dndUnit = 3.7;
      face = mix(face, metal * 0.42, dndIcon(own.z < 0.5 ? @dragon-head : @death-skull, dndTurn(flat_, (own.x - 0.5) * 5.0) * 1.6) * 0.8);
      paint *= mix(1.0, 0.45, smoothstep(1.28, 0.95, length(at - vec2(0.10, -0.16))));
      paint = mix(paint, face, here);
      float spark = pow(max(sin((time * mix(0.6, 1.4, own.y)) + (own.x * 60.0)), 0.0), 20.0) * smoothstep(0.55, 0.0, length(at - vec2(-0.5, 0.5)));
      glint = mix(glint, spark, here);
    }
    // Gems, cut with flat sides
    vec3 which;
    vec2 g = dndPlace(p + (side.yz * 90.0), 31.0, which);
    vec3 hue = which.x < 0.33 ? #e01840 : which.x < 0.66 ? #18b868 : #2868f0;
    float a = atan(g.y, g.x) + which.y, side_ = 6.2832 / 6.0, sector = floor((a / side_) + 0.5);
    float gem = length(g) * cos(a - (sector * side_)), here = smoothstep(0.62, 0.58, gem) * step(0.45, which.z);
    float facet = dndHash(vec3(sector, which.xy * 9.0)).x;
    float flash = pow(max(sin((time * 1.1) + (facet * 6.28) + (which.y * 6.0)), 0.0), 8.0);
    vec3 stone = hue * (gem < 0.30 ? 1.15 : 0.45 + (facet * 0.75));
    paint = mix(paint, #2c1804, smoothstep(0.74, 0.62, gem) * step(0.45, which.z) * 0.8);
    paint = mix(paint, stone + (vec3(1.0) * flash * 0.5), here);
    glint *= 1.0 - here;
    paint = mix(paint, #fffbe0, glint);
    shine = (#ffe890 * glint * 0.8) + (hue * here * (0.08 + (flash * 0.4)));`,
  bestiary: /* glsl */`
    // A page of the Monster Manual, being written. Each beast is inked in, with notes beside it, and fades for the next
    float age = dndCloud(vec3(spot / 26.0, side.x * 9.0)).x, fibre = dndNoise(vec3(spot.x / 1.4, spot.y / 5.0, 3.0)).x;
    paint = mix(#c8a468, #f6e6bc, smoothstep(0.2, 0.75, age) * 0.8 + (fibre * 0.2));
    // Lines of notes, that nobody can read
    float line = (spot.y + (side.y * 30.0)) / 4.2, row = floor(line), y = fract(line) - 0.5;
    float x = spot.x + (side.z * 80.0), word = dndNoise(vec3(x / 3.4, row * 3.0, 2.0)).x;
    float hand = (dndNoise(vec3(x / 0.75, row * 5.0, 7.0)).x - 0.5) * 1.1;
    float note = smoothstep(0.16, 0.06, abs(y - (hand * 0.55))) * step(0.38, word);
    float wrote = smoothstep(0.0, 0.03, fract((time * 0.045) + (row * 0.071)) - fract((x / 130.0) + 0.5) * 0.45);
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 30.0, which);
    // Which beast it is changes while there's nothing to see
    float turn = (time * 0.085) + which.y, stage = fract(turn);
    vec3 own = dndHash(vec3(floor(turn), which.xz * 9.0));
    float n = floor(own.x * 8.0);
    float id = n < 1.0 ? @griffin-symbol : n < 2.0 ? @hydra : n < 3.0 ? @giant-squid : n < 4.0 ? @cyclops : n < 5.0 ? @medusa-head : n < 6.0 ? @wyvern : n < 7.0 ? @spider-alt : @minotaur;
    float beast = dndIcon(id, at), clear = smoothstep(1.35, 0.95, length(at));
    // The pen goes down it from the top
    float pen = 1.15 - (smoothstep(0.02, 0.24, stage) * 2.4), drawn = smoothstep(pen - 0.06, pen + 0.10, at.y) * smoothstep(1.0, 0.93, stage);
    float hatch = smoothstep(-0.25, 0.25, sin((at.x + at.y) * 34.0));
    vec3 ink = mix(#6c1810, #28140c, step(0.35, own.y));
    paint = mix(paint, ink, note * (1.0 - clear) * wrote * 0.62);
    // Its outline is solid, and it's shaded down one side
    float shade = mix(1.0, mix(0.78, 1.0, hatch), smoothstep(-0.2, 0.5, at.x - (at.y * 0.4)));
    paint = mix(paint, ink, beast * drawn * shade * 0.92);
    float wet = smoothstep(0.16, 0.0, abs(at.y - pen - 0.04)) * beast * step(stage, 0.26);
    paint = mix(paint, #100804, wet);
    shine = #c88040 * wet * 0.10;`,

  /* ---- Heroes of the Borderlands ---- */
  keep: /* glsl */`
    // The Keep's walls by torchlight
    vec2 p = spot + (side.xy * 60.0);
    float course = floor(p.y / 8.0);
    p.x += mod(course, 2.0) * 8.0;
    vec2 cell = vec2(floor(p.x / 16.0), course), at = vec2(fract(p.x / 16.0) * 16.0, fract(p.y / 8.0) * 8.0);
    float joint = min(min(at.x, 16.0 - at.x), min(at.y, 8.0 - at.y));
    vec3 own = dndHash(vec3(cell, 3.0));
    float rough = dndCloud(vec3(spot / 5.0, own.x * 20.0)).x;
    vec3 stone = mix(#5c5a58, #aaa296, (own.y * 0.6) + (rough * 0.5));
    paint = mix(#26221f, stone, smoothstep(0.4, 1.4, joint));
    vec2 torch = vec2(cos((time * 0.35) + (side.z * 6.0)) * 30.0, sin((time * 0.27) + (side.x * 6.0)) * 22.0);
    float flicker = 0.82 + (0.18 * dndNoise(vec3(time * 4.0, side.x * 9.0, 0.0)).x) + (0.06 * sin(time * 13.0));
    float light = exp(-dot(spot - torch, spot - torch) / 800.0) * flicker;
    paint *= mix(#34405c, #ffb060, light) * mix(1.1, 1.9, light);
    shine = #ff8020 * light * light * 0.12;`,
  chaoscaves: /* glsl */`
    // The Caves of Chaos: something grins as the torch goes past, then it's gone
    float r = dndCloud(vec3((spot + (side.xy * 50.0)) / 17.0, 3.0)).x;
    paint = mix(#170e0a, #4c3020, smoothstep(0.25, 0.75, r));
    float strata = dndLine((fract((r * 7.0) + (spot.y / 26.0)) - 0.5) * 6.0, 0.35);
    paint = mix(paint, #0c0604, strata * 0.6);
    vec2 torch = vec2(sin((time * 0.45) + (side.x * 6.0)) * 40.0, cos((time * 0.33) + (side.y * 6.0)) * 30.0);
    float light = exp(-dot(spot - torch, spot - torch) / 850.0) * (0.88 + (0.12 * sin(time * 11.0)));
    vec3 which;
    vec2 at = dndPlace(spot + (side.yz * 90.0), 27.0, which);
    float id = which.z < 0.6 ? @goblin-head : which.z < 0.85 ? @orc-head : @horned-skull;
    float face = dndIcon(id, at);
    paint = mix(paint, mix(paint * 1.3, mix(#86a03c, #c07838, step(0.6, which.z)), light), face);
    paint = mix(paint, paint * vec3(2.2, 1.5, 0.9), light);
    shine = (#ff7818 * light * 0.10) + (#d0ff50 * face * light * 0.12);`,
  borderwilds: /* glsl */`
    // Pine woods in the morning mist
    float y = spot.y;
    paint = mix(#ffcf8c, #6fa8c8, smoothstep(-6.0, 32.0, y));
    for ( int i = 0; i < 4; i++ ) {
      float n = float(i), size = 13.0 + (n * 5.0), x = (spot.x + (time * (0.5 + n)) + (side.y * 80.0)) / size + (n * 0.37);
      vec3 own = dndHash(vec3(floor(x), n, 4.0));
      float ground = 13.0 - (n * 15.0) + ((own.x - 0.5) * 6.0);
      dndUnit = size * 0.62;
      vec2 at = vec2((fract(x) - 0.5) / 0.62, (y - ground) / dndUnit);
      vec3 green = mix(#6c9c90, #0c3018, n / 3.0);
      float tree = max(dndIcon(@pine-tree, at), step(at.y, -0.85));
      paint = mix(paint, green, tree);
      paint = mix(paint, #f0d8b0, smoothstep(ground, ground - 11.0, y) * 0.22 * (1.0 - (n / 4.0)));
    }`,

  /* ---- Tasha's Cauldron of Everything ---- */
  cauldron: /* glsl */`
    // A rolling boil: bubbles that swell, crowd each other and pop
    vec3 brew = dndCloud(vec3(spot / 24.0, (time * 0.35) + (side.x * 9.0)));
    paint = mix(#1c5c08, #84d81c, smoothstep(0.2, 0.8, brew.x));
    float light = smoothstep(0.55, 0.85, brew.x) * 0.5;
    for ( int i = 0; i < 3; i++ ) {
      float n = float(i), size = 21.0 - (n * 5.0);
      vec2 p = (spot + (side.yz * 60.0) + vec2(n * 13.0, (n * 7.0) - (time * 1.5))) / size, cell = floor(p);
      vec3 own = dndHash(vec3(cell, n + 2.0));
      float life = fract((time * mix(0.35, 0.65, own.z)) + (own.x * 9.0));
      float wide = 0.40 * sqrt(life) * smoothstep(1.0, 0.94, life);
      vec2 off = fract(p) - 0.5 - ((own.xy - 0.5) * 0.18);
      float far = length(off);
      float body = smoothstep(wide, wide - 0.05, far), skin = smoothstep(0.05, 0.0, abs(far - wide + 0.03)) * step(0.05, wide);
      float dot_ = smoothstep(0.09, 0.04, length(off - (vec2(-0.35, 0.42) * wide)));
      paint = mix(paint, mix(#3c9c10, #d8ff60, smoothstep(-0.4, 0.4, off.y / max(wide, 0.05))), body * 0.55);
      paint = mix(paint, #f4ffb8, max(skin * 0.85, dot_ * body));
      light = max(light, max(skin, dot_ * body) * 0.9);
    }
    shine = #80f010 * light * 0.5;
    rim = #a0ff30;
    glow = #70e808 * light * 0.42;`,
  laughter: /* glsl */`
    // Tasha's hideous laughter, which gets louder
    float r = length(q);
    float beat = abs(sin((time * 2.6) + (side.x * 6.0))) * smoothstep(-0.3, 0.6, sin((time * 0.7) + (side.x * 6.0)));
    float wave = 0.5 + (0.5 * sin((r * 11.0) - (time * 5.0)));
    paint = mix(#8c1078, #f0509c, smoothstep(0.2, 0.8, wave) * 0.55 + (beat * 0.15));
    vec3 which;
    vec2 at = dndPlace(spot + (side.xy * 90.0), 28.0, which);
    float shake = sin((time * 21.0) + (which.x * 9.0)) * beat * 0.10;
    at = dndTurn(at, ((which.y - 0.5) * 0.7) + shake) * mix(1.25, 0.98, beat);
    float grin = dndIcon(which.z < 0.6 ? @sharp-smile : @imp-laugh, at);
    paint = mix(paint, mix(#ffe45c, #fffbe0, beat), grin);
    shine = #ffc040 * grin * beat * 0.18;`,
  tattoos: /* glsl */`
    // Spellwrought tattoos on brown skin, with magic running through the ink
    float r = length(q), a = atan(q.y, q.x);
    float skin = dndCloud(vec3(spot / 20.0, side.x * 9.0)).x;
    paint = mix(#84502c, #c08454, skin);
    float ring = floor((r - 0.62) / 0.24), within = fract((r - 0.62) / 0.24);
    float count = floor(6.2832 * (0.74 + (ring * 0.24)) * 3.2);
    float saw = abs(fract(a * count / 6.2832) - 0.5) * 2.0;
    float ink = 0.0;
    float kind = mod(ring + floor(side.x * 3.0), 3.0);
    if ( kind < 0.5 ) ink = smoothstep(0.06, -0.06, (saw * 0.75) + 0.12 - within);
    else if ( kind < 1.5 ) ink = smoothstep(0.10, 0.04, abs(within - 0.5 - (sin(a * count) * 0.22)));
    else ink = max(smoothstep(0.10, 0.05, abs(within - 0.18)), max(smoothstep(0.10, 0.05, abs(within - 0.82)), smoothstep(0.60, 0.52, saw) * step(0.36, within) * step(within, 0.64)));
    ink *= step(0.0, ring);
    float run = pow(0.5 + (0.5 * sin((a * 2.0) - (time * 1.5) + (ring * 1.9) + (side.y * 6.0))), 6.0);
    paint = mix(paint, mix(#14203c, #48e0d8, run), ink * 0.94);
    shine = #28d0d0 * ink * run * 0.6;`
};
