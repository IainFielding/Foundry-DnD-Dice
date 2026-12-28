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
  beholder: /* glsl */`
    // Every side is the beholder's great eye, which widens and narrows as it looks at you. Its highest number fires all ten of its
    // eye rays, and its lowest is its antimagic cone, which drains the colour from the die and stops it
    float now = time - (max(dndSince - 1.1, 0.0) * max(-dndMood, 0.0));
    float r = length(q), a = atan(q.y, q.x);
    float wide = 0.78 + (0.10 * sin((now * 0.7) + (side.x * 6.0))) + (0.03 * sin(now * 2.3)) - (0.30 * dndBest);
    vec3 grain = dndNoise(vec3(cos(a) * 9.0, sin(a) * 9.0, (r * 1.6) - (now * 0.10)));
    float fibre = smoothstep(0.25, 0.75, grain.x);
    vec3 iris = mix(#0a6048, #42f0a0, fibre * smoothstep(1.7, wide, r));
    iris = mix(iris, #e4ffb0, smoothstep(0.16, 0.0, abs(r - wide - 0.10)) * mix(0.4, 1.0, fibre));
    iris = mix(iris, #1c1030, smoothstep(1.35, 1.75, r));
    paint = mix(iris, #04080c, smoothstep(wide + 0.02, wide - 0.05, r));
    float ray = smoothstep(0.30, 0.0, abs(r - wide - 0.12)) * mix(0.35, 1.0, fibre);
    shine = #30e890 * ray * 0.55;
    rim = #1c9c70;
    glow = #28e08c * ray * 0.5;
    if ( dndBest > 0.0 ) {
      // Charm, paralysis, fear, slowness, enervation, telekinesis, sleep, petrification, disintegration and death
      vec3 rays[10] = vec3[10](#ff58b8, #ffd830, #8c30ff, #3070ff, #a0ff28, #28e8ff, #5848ff, #ff8c28, #28ff60, #ff2020);
      vec3 beams = vec3(0.0), lit = vec3(0.0), here = normalize(dndSpot);
      for ( int i = 0; i < 10; i++ ) {
        float n = float(i), when = dndSince - 0.10 - (n * 0.07);
        if ( when < 0.0 ) continue;
        // Spread evenly round the die, each sweeping about its own way
        float high = 1.0 - ((n + 0.5) / 5.0), turn = (n * 2.39996) + (dndSeed * 6.28) + (time * (mod(n, 2.0) < 0.5 ? 0.55 : -0.45));
        high = clamp(high + (0.16 * sin((time * 0.9) + (n * 1.7))), -0.98, 0.98);
        vec3 way = vec3(cos(turn) * sqrt(1.0 - (high * high)), high, sin(turn) * sqrt(1.0 - (high * high)));
        // How near our line of sight comes to the beam, which runs from the middle of the die out through its side
        float slant = dot(dndInto, way), along = dot(dndSpot, way), into_ = dot(dndSpot, dndInto);
        float out_ = (along - (slant * into_)) / max(1.0 - (slant * slant), 0.02);
        float miss = length(dndSpot + (dndInto * max((slant * out_) - into_, 0.0)) - (way * max(out_, 0.0)));
        float burst = 1.0 + (2.0 * exp(-when * 5.0)), flicker = 0.85 + (0.15 * sin((time * 31.0) + (n * 9.0)));
        float beam = (smoothstep(4.2, 1.6, miss) + (0.10 * exp(-miss * miss / 70.0))) * flicker * smoothstep(6.0, 22.0, out_);
        // Where it comes out
        float spot_ = pow(max(dot(here, way), 0.0), 260.0);
        beams += rays[i] * ((beam * 1.1) + (spot_ * burst * 0.8));
        beams += vec3(1.0) * ((smoothstep(1.5, 0.0, miss) * 0.25 * beam) + (spot_ * spot_ * 0.35));
        lit += rays[i] * pow(max(dot(here, way), 0.0), 14.0) * burst;
      }
      paint *= 1.0 - (0.90 * dndBest);
      shine = mix(shine, (shine * 0.06) + (beams * 0.9), dndBest);
      rim = mix(rim, lit * 1.3, dndBest);
      glow = mix(glow, beams * 0.22, dndBest);
    }
    if ( dndMood < 0.0 ) {
      // It opens from the side that faces you, with a pale edge
      float edge = 1.0 - dot(normalize(dndSpot), normalize(dndEye)), wave = max(dndSince - 0.1, 0.0) * 1.7;
      float gone = smoothstep(wave, wave - 0.12, edge), front = smoothstep(0.14, 0.0, abs(edge - wave + 0.06)) * step(0.001, wave);
      float grey = dot(paint, vec3(0.30, 0.59, 0.11));
      paint = mix(paint, vec3(0.92, 0.96, 1.0) * ((grey * 0.55) + 0.012), gone);
      shine = mix(shine, vec3(0.0), gone) + (#b8d0ff * front * 0.7);
      rim = mix(rim, vec3(0.0), gone) + (#b8d0ff * front);
      dndDrained = gone;
      glow = mix(glow, vec3(0.0), gone) + (#b8d0ff * front * 0.5);
    }`,
  gelatinous: /* glsl */`
    // A gelatinous cube, and what's left of the last party hanging in it at different depths
    float jelly = dndCloud((dndDeep(14.0) / 30.0) + (vec3(0.2, -0.3, 0.2) * time * 0.18)).x;
    paint = mix(#0f5a50, #58d0a0, smoothstep(0.2, 0.8, jelly));
    vec2 sway = vec2(sin((time * 0.7) + (side.x * 6.0)), cos(time * 0.5)) * 2.0;
    vec3 which;
    vec2 far = dndPlace(spot + dndShift(34.0) + (side.xy * 90.0) + (sway * 0.6), 22.0, which);
    paint = mix(paint, #2a7c6c, dndIcon(which.z < 0.5 ? @broken-bone : @cog, dndTurn(far, which.x * 6.28)) * 0.75);
    vec2 near = dndPlace(spot + dndShift(12.0) + (side.yz * 90.0) + sway, 31.0, which);
    near = dndTurn(near, ((which.x - 0.5) * 2.5) + (sin((time * 0.45) + (which.y * 6.28)) * 0.25));
    float id = which.z < 0.28 ? @death-skull : which.z < 0.52 ? @broken-bone : which.z < 0.72 ? @broadsword : which.z < 0.88 ? @two-coins : @round-potion;
    float thing = dndIcon(id, near);
    paint = mix(paint, id == @two-coins ? #f0cc58 : #eafadc, thing * 0.88);
    vec3 own;
    float bubble = dndSpeck((dndDeep(6.0) - (dndUp * time * 3.0)) / 13.0, own);
    float skin = smoothstep(0.03, 0.0, abs(bubble - (0.10 + (own.x * 0.09)))) * step(0.35, own.y);
    paint = mix(paint, #d0ffe8, skin * 0.8);
    shine = #40e0a0 * ((jelly * 0.10) + (skin * 0.2));`,
  mimic: /* glsl */`
    // A treasure chest, until it opens its eyes, has a look round, and bites. Only the side that's facing you does
    bool d4 = abs(dndReach - 56.6) < 1.0, d6 = abs(dndReach - 52.0) < 1.0, d12 = abs(dndReach - 44.2) < 1.0, d2 = dndReach > 80.0;
    vec3 eye = normalize(dndEye);
    // Which side is on top, as the table's seen from above. Dice by its edges are seen at a slant, so where the eye is won't do
    float awake = smoothstep(0.90, 0.95, abs(normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))).z));
    vec2 flat_ = q;
    if ( d4 ) {
      // Three sides of a d4 lean towards you, so it's only the nearest. The nudge is for when they're all as near
      eye += vec3(0.05, 0.03, 0.01);
      vec3 n = sign(dndFacing) * 0.57735, a = n * vec3(1.0, -1.0, -1.0), b = n * vec3(-1.0, 1.0, -1.0), c = n * vec3(-1.0, -1.0, 1.0);
      vec3 far = vec3(dot(a, eye), dot(b, eye), dot(c, eye));
      awake = step(max(far.x, max(far.y, far.z)), dot(n, eye));
      // Its numbers go all ways up, so the chest stands the way the die does. Each corner is opposite a side
      vec3 top = far.x < min(far.y, far.z) ? -a : far.y < far.z ? -b : -c;
      top = normalize(top - (n * dot(top, n)));
      flat_ = vec2(dot(dndSpot, cross(top, n)), dot(dndSpot, top)) / dndReach;
    }
    // Each kind of die takes its own time, so they don't all bite at once. It's mid-bite at 20 seconds, which is where dice that
    // don't move are stopped
    float t = mod(time - 15.3, 7.3 + ((dndReach - 30.35) * 0.03));
    float bang = max(t - 3.95, 0.0), sprung = max(t - 4.07, 0.0);
    float jaw = smoothstep(3.95, 4.07, t) * (1.0 + (0.16 * exp(-sprung * 6.0) * cos(sprung * 28.0)));
    // Two chomps, then it shuts
    jaw *= 1.0 - (0.85 * (1.0 - smoothstep(0.03, 0.16, abs(t - 5.20)))) - (0.85 * (1.0 - smoothstep(0.03, 0.16, abs(t - 5.65))));
    jaw *= (1.0 - smoothstep(6.15, 6.30, t)) * awake;
    float lids = ((smoothstep(2.0, 2.4, t) * 0.42) + (smoothstep(3.85, 3.95, t) * 0.58)) * (1.0 - smoothstep(6.6, 6.95, t)) * awake;
    float glance = (smoothstep(3.1, 3.18, t) * 2.0) - smoothstep(2.6, 2.68, t) - smoothstep(3.6, 3.68, t);
    vec2 p = flat_ + (vec2(sin(t * 70.0), cos(t * 57.0)) * 0.05 * exp(-bang * 5.0) * step(3.95, t) * awake);
    float soft = max(dndPixel / dndReach, 0.015);

    // Where its mouth and eyes go, round the number. A d4 has its numbers in the corners, so they're between those
    float seam = d4 ? -0.36 : 0.0, wide = d2 ? 0.80 : d4 ? 1.05 : 1.12, tall = d2 ? 0.86 : d4 ? 0.52 : d12 ? 0.74 : 0.82;
    vec2 eyes = d2 ? vec2(0.66, 0.50) : d4 ? vec2(0.40, 0.42) : d6 ? vec2(0.72, 0.76) : d12 ? vec2(0.25, 0.94) : vec2(0.27, 1.13);
    float big = d2 ? 0.17 : d4 ? 0.22 : 0.20;
    float up = p.y - seam, across = p.x / wide;
    // How far this is inside its lips, which are an ellipse. The seam between the lid and the chest runs on past them
    vec2 lips = vec2(wide, max(jaw * tall, 0.001)), at = vec2(p.x, up) / lips;
    float inside = length(at) * (1.0 - length(at)) / max(length(at / lips), 0.0001);
    // The d20 and d12 have too many small sides for that, and for straps. They have one band, right round the middle of the die,
    // which goes straight across the highest side
    bool banded = d12 || (abs(dndReach - 30.35) < 0.5);
    vec3 pole = d12 ? vec3(0.68819, 0.58779, 0.42533) : vec3(0.35682, -0.93417, 0.0), ahead = normalize(cross(pole, vec3(0.0, 0.0, 1.0)));
    float high = banded ? dot(dndSpot, pole) / dndReach : up;
    if ( !banded ) inside = max(inside, -abs(up));

    // Planks, paler on the lid, with straps down them and a rail along each side of the gap
    float plank = floor(up / 0.36);
    vec3 own = dndHash(vec3(plank, side.yz * 9.0));
    float grain = dndNoise(vec3((p.x * 1.9) + (own.x * 20.0), p.y * 26.0, 3.0)).x;
    paint = mix(#54280e, #8c4e20, (grain * 0.7) + (own.y * 0.3)) * (high > 0.0 ? 1.35 : 0.9);
    float joint = (0.5 - abs(fract(up / 0.36) - 0.5)) * 0.36;
    paint *= mix(0.35, 1.0, smoothstep(0.0, 0.035, joint));
    float strap = banded ? abs(high) : abs(abs(p.x) - 0.84), rail = abs(-inside - 0.075);
    // There's no rail on those until its mouth opens
    if ( banded ) rail += 1.0 - smoothstep(0.02, 0.06, jaw);
    float round_ = atan(dot(dndSpot, cross(pole, ahead)), dot(dndSpot, ahead)) / 6.2832, studs = d12 ? 20.0 : 30.0;
    vec2 stud = vec2(strap, banded ? (fract(round_ * studs) - 0.5) * (d12 ? 0.54 : 0.58) : (fract((up / 0.44) + 0.5) - 0.5) * 0.44);
    // A glint slides over the brass, so that it's never quite still
    float glint = pow(0.5 + (0.5 * sin(((p.x + p.y) * 2.0) - (time * 1.5))), 6.0) * 0.45;
    vec3 brass = mix(#a86c14, #f4c040, smoothstep(0.10, 0.0, strap)) * (mix(0.85, 1.1, grain) + glint);
    paint = mix(paint, #1c0a08, 1.0 - smoothstep(0.125, 0.125 + soft, strap));
    paint = mix(paint, brass, 1.0 - smoothstep(0.095, 0.095 + soft, strap));
    paint = mix(paint, #6c3c08, 1.0 - smoothstep(0.035, 0.035 + soft, length(stud)));
    paint = mix(paint, #1c0a08, 1.0 - smoothstep(0.095, 0.095 + soft, rail));
    paint = mix(paint, mix(#b07818, #f8cc54, grain) * (1.0 + glint), 1.0 - smoothstep(0.045, 0.045 + soft, rail));

    // Its mouth opens round the number, so what's close round that has to go dark too. Only the number itself is pale
    float gape = smoothstep(-soft, soft, inside) * smoothstep(0.02, 0.10, jaw), clear = dndRoom;
    float number = smoothstep(0.10, 0.22, diffuseColor.g);
    dndRoom = max(dndRoom, gape * (1.0 - number));
    vec3 throat = mix(#7c1428, #24040c, smoothstep(0.0, 0.45, inside));
    float point = 1.0 - (abs(fract(p.x / 0.29) - 0.5) * 2.0);
    float tooth = (point * mix(0.20, 0.44, abs(across)) * min(jaw, 1.0)) - inside;
    throat = mix(throat, #1c0a08, smoothstep(-0.05, -0.02, tooth) * clear);
    throat = mix(throat, mix(#d8c088, #fffbe8, smoothstep(0.0, 0.12, tooth)), smoothstep(-soft, soft, tooth) * clear);
    paint = mix(paint, throat, gape);
    // Its tongue hangs out over the bottom lip
    float fat = d4 ? 0.20 : 0.24;
    vec2 lick = vec2(p.x - (sin((t * 9.0) + (up * 4.0)) * 0.05 * (0.2 - up)), up + (jaw * (d4 ? 0.36 : tall + 0.05)));
    float tongue = max(abs(lick.x), length(vec2(lick.x, min(lick.y, 0.0)))) - fat;
    float out_ = smoothstep(0.35, 0.7, jaw) * step(up, 0.0) * clear;
    paint = mix(paint, #1c0a08, (1.0 - smoothstep(0.035, 0.035 + soft, tongue)) * out_);
    vec3 pink = mix(#a81c44, #ff6490, smoothstep(0.0, 0.05, abs(lick.x)));
    paint = mix(paint, pink, (1.0 - smoothstep(-soft, soft, tongue)) * out_);

    // Angry yellow eyes. They're slits until it bites
    vec2 e = vec2(abs(p.x) - eyes.x, p.y - eyes.y - (jaw * 0.03)) / vec2(big, d4 ? big * 1.4 : big);
    float ball = length(vec2(e.x, e.y / max(lids, 0.05))) - 1.0;
    ball = max(ball, (e.y - (e.x * 0.55) - (0.45 * lids)) * 0.9) * mix(0.35, 1.0, lids);
    float shown = smoothstep(0.02, 0.12, lids), blur = soft / big;
    paint = mix(paint, #1c0a08, (1.0 - smoothstep(0.20, 0.20 + blur, ball)) * shown);
    float white = (1.0 - smoothstep(-blur, blur, ball)) * shown;
    vec2 pupil = vec2(e.x - (glance * 0.45 * sign(p.x)), e.y);
    float slit = smoothstep(1.0 - blur, 1.0 + (blur * 2.0), length(pupil / vec2(0.26, 0.60)));
    paint = mix(paint, mix(#1c0a08, mix(#ffe040, #f09010, smoothstep(0.3, 1.0, length(e))), slit), white);
    shine = #ffc020 * white * slit * 0.22;`,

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
