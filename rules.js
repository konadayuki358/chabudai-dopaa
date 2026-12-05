export const ITEMS = {
  table:  { name: "ちゃぶ台", color: "#96492e", mass: 4.1, drift: .88, lift: .85, bounce: .30, glide: .95, spin: 4.2, size: 1.12, points: 2, base: 8 },
  sticks: { name: "箸",       color: "#bd542d", mass: .15, drift: 1.27, lift: 1.15, bounce: .27, glide: 1.07, spin: 11,  size: .25, points: 2, base: 4 },
  rice:   { name: "茶碗",     color: "#477c91", mass: .43, drift: .97, lift: 1.02, bounce: .51, glide: 1.16, spin: 7.6, size: .46, points: 3, base: 5 },
  soup:   { name: "味噌汁のお椀", color: "#a23e35", mass: .67, drift: .80, lift: .90, bounce: .35, glide: 1.01, spin: 5.6, size: .46, points: 3, base: 6 },
  plate:  { name: "小皿",     color: "#58794e", mass: .32, drift: 1.19, lift: .91, bounce: .28, glide: 1.23, spin: 6.8, size: .34, points: 2, base: 5 },
  cup:    { name: "湯のみ",   color: "#597852", mass: .49, drift: .91, lift: 1.02, bounce: .47, glide: .83, spin: 8.2, size: .48, points: 3, base: 5 },
  phone:  { name: "黒電話",   color: "#393b36", mass: 1.86, drift: .65, lift: .79, bounce: .19, glide: .84, spin: 3.5, size: .57, points: 4, base: 15 },
  cat:    { name: "招き猫",   color: "#b78333", mass: .88, drift: .90, lift: 1.09, bounce: .40, glide: .82, spin: 6.3, size: .61, points: 4, base: 15 },
  daruma: { name: "ダルマ",   color: "#af3c30", mass: 1.09, drift: .90, lift: .88, bounce: .62, glide: 1.31, spin: 7.3, size: .58, points: 4, base: 15 },
};

export const MEN = {
  paper: { name: "新聞おじさん", prop: "paper", color: "#78926a", bonus: 45, reaction: "新聞、裏返し。" },
  tea:   { name: "お茶おじさん", prop: "tea",   color: "#777b9e", bonus: 35, reaction: "お茶のおかわり。" },
  fan:    { name: "うちわおじさん", prop: "fan", color: "#ae654c", bonus: 40, reaction: "うちわ、風に負ける。" },
  shogi:  { name: "将棋おじさん", prop: "shogi", color: "#536d81", bonus: 45, reaction: "飛んだのは飛車でした。" },
  bonsai: { name: "盆栽おじさん", prop: "bonsai", color: "#747b47", bonus: 50, reaction: "盆栽に「おかえり」と言った。" },
  radio:  { name: "ラジオ体操おじさん", prop: "radio", color: "#b7564b", bonus: 40, reaction: "その動き、体操に追加します。" },
  lucky:  { name: "福引おじさん", prop: "lucky", color: "#d79635", bonus: 120, reaction: "金の玉が出て、自分で拍手。", rare: true },
};

export const WOMEN = {
  pink: { name: "ピンクのおばさん", color: "#c96285", hair: "#533626", bonus: 75, reaction: "ネギだけ先に帰った。", group: "women" },
  green: { name: "緑のおばさん", color: "#648c55", hair: "#594438", bonus: 85, reaction: "ネギ、袋から緊急脱出。", group: "women" },
  leopard: { name: "ヒョウ柄のおばさん", color: "#d6984e", hair: "#754d35", bonus: 105, reaction: "お買い物袋からネギが一本。", group: "women", rare: true },
};

export const STUDENTS = {
  blonde: { name: "金髪の女子高生", hair: "#dca555", ribbon: "#be534e", bonus: 200, reaction: "リボンが風に敬礼した。", group: "students" },
  brown: { name: "茶髪の女子高生", hair: "#915739", ribbon: "#896380", bonus: 185, reaction: "いまの、ものすごい風。", group: "students" },
  blackHair: { name: "黒髪の女子高生", hair: "#3f3841", ribbon: "#b95354", bonus: 180, reaction: "風だけ全力で通り過ぎた。", group: "students" },
};

export const PEOPLE = { ...MEN, ...WOMEN, ...STUDENTS };

export const UFOS = {
  beam: { name: "光で運ぶ", title: "UFOが光で運ぶ！", extra: 13, bonus: 0, duration: 1600, motionStart: .36, motionEnd: .66, reaction: "UFO、そっと置き配。" },
  gray: { name: "グレイがひと押し", title: "グレイが降りてきた！", extra: 9, bonus: 0, duration: 1650, motionStart: .36, motionEnd: .72, reaction: "宇宙から、ひと押し。" },
  collect: { name: "おじさん回収", title: "UFOがおじさんを回収！", bonus: 145, duration: 1500, motionStart: .31, motionEnd: .85, reaction: "おじさん、持ち物ごと浮いてった。" },
};

export const BIKERS = {
  biker: { name: "バイクの兄ちゃん", title: "バイクの兄ちゃんがきた！", extra: 28, bonus: 0, duration: 1450, motionStart: .32, motionEnd: .83, reaction: "コツンの割に、よく飛んだ。" },
};

export const CATS = {
  calico: { name: "三毛猫", fur: "#fff1d2", patch: "#c87843", bonus: 30, extra: 3 },
  black:  { name: "黒猫", fur: "#4b4848", patch: "#655e60", bonus: 60, extra: 5 },
  white:  { name: "白猫", fur: "#fff9e7", patch: "#e7d5cb", bonus: 40, extra: 4 },
};

export const TUNING = {
  hintDelayMs: 3000,
  swipeMinPx: 14,
  distanceStrengthPx: 220,
  chargeGaugeMs: 130,
  chargeMinMs: 380,
  chargeMaxMs: 1450,
  chargeSlopPx: 10,
  chargeBoost: .38,
  speedStrengthPxPerMs: 1.65,
  distanceWeight: .55,
  speedWeight: .45,
  rareChance: .18,
  extraRareChance: .30,
  secondManChance: .68,
  thirdManChance: .22,
  rareManChance: .04,
  womanChance: .08,
  leopardChance: .12,
  studentChance: .035,
  breezeMinSpeed: 3.2,
  breezeHeight: 3.65,
  breezeRadius: 1.50,
  catChance: .22,
  ufoChance: .12,
  bikeChance: .14,
  catDurationMs: 1500,
  catPushStart: .33,
  catPushEnd: .74,
  gravity: 26,
  ticksPerSecond: 90,
  maxSimSeconds: 8,
  minFlightMs: 1650,
  maxFlightMs: 4400,
  resultPauseMs: 300,
  reactionMs: 850,
  reactionHoldMs: 110,
};

const STARTER = ["sticks", "rice", "soup"];
const REGULAR = [...STARTER, "plate", "cup"];
const RARE = ["phone", "cat", "daruma"];
const MAN_TYPES = Object.keys(MEN).filter(id => !MEN[id].rare);
const RARE_MAN_TYPES = Object.keys(MEN).filter(id => MEN[id].rare);
const WOMAN_TYPES = Object.keys(WOMEN).filter(id => !WOMEN[id].rare);
const STUDENT_TYPES = Object.keys(STUDENTS);
const CAT_TYPES = Object.keys(CATS);
const CAT_TARGETS = new Set(["sticks", "rice", "soup", "plate", "cup"]);
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function drawUnique(pool, quantity, random) {
  const remaining = [...pool];
  return Array.from({ length: quantity }, () => remaining.splice(Math.floor(random() * remaining.length), 1)[0]);
}

export function setTable(isFirst, random = Math.random) {
  if (isFirst) return [...STARTER];
  const load = drawUnique(REGULAR, 3, random);
  if (random() < TUNING.rareChance) {
    const rare = drawUnique(RARE, 1, random)[0];
    if (random() < TUNING.extraRareChance) load.push(rare);
    else load[Math.floor(random() * load.length)] = rare;
  }
  return load;
}

export function getStrength(rise, duration, screenWidth) {
  const scaledRise = rise * 390 / screenWidth;
  const distance = clamp(scaledRise / TUNING.distanceStrengthPx, 0, 1);
  const speed = clamp(scaledRise / Math.max(duration, 32) / TUNING.speedStrengthPxPerMs, 0, 1);
  return distance * TUNING.distanceWeight + speed * TUNING.speedWeight;
}

export function chargeLevel(heldMs) {
  return clamp(heldMs / TUNING.chargeMaxMs, 0, 1);
}

function takeAt(pool, fraction) {
  return pool.splice(Math.floor(fraction * pool.length), 1)[0];
}

function drawPeople(quantity, random) {
  const men = [...MAN_TYPES];
  const rareMen = [...RARE_MAN_TYPES];
  const women = [...WOMAN_TYPES];
  const students = [...STUDENT_TYPES];
  let leopardAvailable = true;
  return Array.from({ length: quantity }, () => {
    const roll = random();
    const studentChance = students.length ? TUNING.studentChance : 0;
    const womanChance = women.length || leopardAvailable ? TUNING.womanChance : 0;
    if (roll < studentChance) return takeAt(students, roll / studentChance);
    if (roll < studentChance + womanChance) {
      const fraction = (roll - studentChance) / womanChance;
      const leopardChance = leopardAvailable ? (women.length ? TUNING.leopardChance : 1) : 0;
      if (fraction < leopardChance) {
        leopardAvailable = false;
        return "leopard";
      }
      return takeAt(women, (fraction - leopardChance) / (1 - leopardChance));
    }
    const fraction = (roll - studentChance - womanChance) / (1 - studentChance - womanChance);
    const rareChance = rareMen.length ? TUNING.rareManChance : 0;
    if (fraction < rareChance) return takeAt(rareMen, fraction / rareChance);
    return takeAt(men, (fraction - rareChance) / (1 - rareChance));
  });
}

export function flightCamera(xs, progress) {
  const closest = Math.min(...xs);
  const farthest = Math.max(...xs);
  const pxPerMeter = clamp(306 / Math.max(1, farthest - closest + 3), 2.9, 16);
  const left = (closest + farthest) / 2 - (83 + 121 * Math.min(progress * 4, 1)) / pxPerMeter;
  return { left, pxPerMeter };
}

function planEncounter(bodies, people, startAt, random) {
  const roll = random();
  const targets = bodies.flatMap((body, index) => body.resting ? [{ body, index }] : []);
  const small = targets.filter(({ body }) => CAT_TARGETS.has(body.id));
  const pick = pool => pool[Math.floor(random() * pool.length)];
  const onObject = (group, id, spec, pool) => {
    const { body, index } = pick(pool);
    return { ...spec, group, id, item: body.id, index, x: body.x, startAt, endAt: startAt + spec.duration };
  };

  if (roll < TUNING.catChance && small.length) {
    const id = pick(CAT_TYPES);
    const cat = CATS[id];
    return onObject("cats", id, {
      ...cat, title: `${cat.name}がきた！`, duration: TUNING.catDurationMs,
      motionStart: TUNING.catPushStart, motionEnd: TUNING.catPushEnd, reaction: "猫がひと押し。",
    }, small);
  }
  if (roll >= TUNING.catChance && roll < TUNING.catChance + TUNING.ufoChance && targets.length) {
    const { left, pxPerMeter } = flightCamera(bodies.map(body => body.x), 1);
    const onScreen = people.filter(person => {
      const x = (person.x - left) * pxPerMeter;
      return MEN[person.id] && x >= 17 && x <= 403;
    });
    const id = pick(onScreen.length ? ["beam", "gray", "collect"] : ["beam", "gray"]);
    const spec = UFOS[id];
    if (id === "collect") {
      const person = pick(onScreen);
      return { ...spec, group: "ufos", id, person: person.id, x: person.x, startAt, endAt: startAt + spec.duration };
    }
    return onObject("ufos", id, spec, small.length ? small : targets);
  }
  const bikeFrom = TUNING.catChance + TUNING.ufoChance;
  if (roll >= bikeFrom && roll < bikeFrom + TUNING.bikeChance && targets.length) {
    return onObject("bikes", "biker", BIKERS.biker, small.length ? small : targets);
  }
  return null;
}

export function encounterMotion(encounter, elapsed) {
  if (!encounter || elapsed < encounter.startAt) return null;
  const progress = clamp((elapsed - encounter.startAt) / (encounter.endAt - encounter.startAt), 0, 1);
  const portion = (start, end) => clamp((progress - start) / (end - start), 0, 1);
  const travel = portion(encounter.motionStart, encounter.motionEnd);
  const easeOut = 1 - (1 - travel) ** 2;
  const moving = travel > 0 && travel < 1;
  if (encounter.id === "collect") return { progress, distance: 0, lift: easeOut, height: 0, spin: 0, moving: false };
  if (encounter.id === "beam") {
    const height = 2.35 * portion(.22, .38) * (1 - portion(.64, .81));
    return { progress, distance: encounter.extra * travel, height, spin: 0, moving: moving || height > 0 };
  }
  if (encounter.id === "biker") {
    return { progress, distance: encounter.extra * travel, height: Math.sin(Math.PI * travel) * 3.1, spin: travel * Math.PI * 4, moving };
  }
  return { progress, distance: encounter.extra * easeOut, height: 0, spin: encounter.extra * easeOut * 1.6, moving };
}

export function simulateThrow(load, strength, random = Math.random) {
  const step = 1 / TUNING.ticksPerSecond;
  const loadMass = load.reduce((sum, id) => sum + ITEMS[id].mass, 0);
  const loadOffset = load.reduce((sum, id, index) => sum + (index - (load.length - 1) / 2) * ITEMS[id].mass, 0);
  const push = (5.8 + 48 * strength) / (1 + loadMass * .069);
  const lift = 5.6 + 15.5 * strength;
  const bodies = ["table", ...load].map((id, index) => {
    const item = ITEMS[id];
    const yaw = index ? (index - 1 - (load.length - 1) / 2) * .46 : 0;
    return {
      id, x: 0, y: (index ? 1.31 : .65) + yaw * .26, radius: item.size,
      vx: push * item.drift * (.94 + random() * .12) + yaw + loadOffset * (index ? -.08 : .28),
      vy: lift * item.lift * (.92 + random() * .16),
      angle: yaw * .2, spin: item.spin * (index % 2 ? 1 : -1) * (.72 + strength * .44),
      lane: index ? 7 + yaw * 17 : 0, resting: false, grounded: false, bounces: 0,
    };
  });
  const flightReach = Math.max(...bodies.map(body => {
    const airtime = (body.vy + Math.sqrt(body.vy ** 2 + 2 * TUNING.gravity * body.y)) / TUNING.gravity;
    return body.vx * airtime;
  }));
  const peopleCount = 1 + Number(random() < TUNING.secondManChance) + Number(random() < TUNING.thirdManChance);
  const people = drawPeople(peopleCount, random).map((id, index) => ({
    id,
    x: flightReach * ([.25, .91, 1.46][index] + random() * [1.12, .60, .43][index]) + 2.4,
    hit: null,
  }));
  const events = [];
  const frames = [];
  const snapshot = () => bodies.map(({ x, y, angle, resting }) => ({ x, y, angle, resting }));
  frames.push(snapshot());

  for (let tick = 1; tick <= TUNING.maxSimSeconds * TUNING.ticksPerSecond; tick += 1) {
    for (const body of bodies) {
      if (body.resting) continue;
      const item = ITEMS[body.id];
      const previousX = body.x;
      const previousY = body.y;
      body.x += body.vx * step;
      body.angle += body.spin * step;

      if (body.grounded) {
        body.vx *= Math.exp(-step * 3.15 / item.glide);
        body.spin *= Math.exp(-step * 4.4);
        if (body.vx < .35) {
          body.vx = 0;
          body.resting = true;
        }
      } else {
        body.vx *= Math.exp(-step * .13);
        body.vy -= TUNING.gravity * step;
        body.y += body.vy * step;
        if (body.y <= 0) {
          body.y = 0;
          body.bounces += 1;
          if (body.bounces <= 2 || body.vy < -4.7) {
            events.push({ type: "land", tick, x: body.x, id: body.id, lane: body.lane, hard: body.vy < -8 || body.id === "table" });
          }
          body.vy *= -item.bounce;
          body.vx *= .58 + item.glide * .13;
          body.spin *= .72;
          if (body.vy < 2.5) {
            body.vy = 0;
            body.grounded = true;
          }
        }
      }

      for (const person of people) {
        if (person.hit || body.vx < .8) continue;
        const breeze = PEOPLE[person.id].group === "students";
        if (breeze && (body.grounded || body.vx < TUNING.breezeMinSpeed)) continue;
        const radius = (breeze ? TUNING.breezeRadius : .46) + body.radius;
        const height = (breeze ? TUNING.breezeHeight : 2.16) + body.radius;
        if (previousX > person.x + radius || body.x < person.x - radius || Math.min(previousY, body.y) > height) continue;
        person.hit = { tick, item: body.id, breeze };
        events.push({ type: "hit", tick, x: person.x, id: person.id });
        if (!breeze) body.vx *= .92;
      }
    }
    frames.push(snapshot());
    if (bodies.every(body => body.resting)) break;
  }

  const hits = people.filter(person => person.hit).sort((a, b) => a.hit.tick - b.hit.tick);
  const bonus = hits.reduce((sum, person) => sum + PEOPLE[person.id].bonus, 0);
  const duration = clamp((frames.length - 1) * 1000 / TUNING.ticksPerSecond / 1.23, TUNING.minFlightMs, TUNING.maxFlightMs);
  const lastHit = hits.at(-1);
  const endReaction = lastHit ? lastHit.hit.tick * duration / (frames.length - 1) + TUNING.reactionMs + TUNING.reactionHoldMs : 0;
  const settledAt = Math.max(duration + TUNING.resultPauseMs, endReaction);
  const encounter = planEncounter(bodies, people, settledAt, random);

  const rows = bodies.map((body, index) => {
    const extra = encounter?.index === index ? encounter.extra : 0;
    const distance = Math.max(0, Math.round(body.x + extra));
    const item = ITEMS[body.id];
    return { id: body.id, distance, points: item.base + distance * item.points };
  });
  return {
    bodies, people, events, frames, rows, hits, bonus, duration, encounter,
    resultAt: encounter?.endAt ?? settledAt,
    total: rows.reduce((sum, row) => sum + row.points, bonus + (encounter?.bonus ?? 0)),
  };
}

export function recordThrow(stats, rows) {
  return rows.map(row => {
    const previous = stats.records[row.id];
    const best = !previous || row.distance > previous.best;
    stats.records[row.id] = {
      count: (previous?.count ?? 0) + 1,
      best: best ? row.distance : previous.best,
    };
    stats.items += 1;
    stats.distance += row.distance;
    return { ...row, discovered: !previous, best };
  });
}

export function recordResult(stats, run) {
  const rows = recordThrow(stats, run.rows);
  stats.throws += 1;
  stats.scoreTotal += run.total;
  stats.scoreBest = Math.max(stats.scoreBest, run.total);
  for (const { id } of run.hits) {
    const collection = stats[PEOPLE[id].group ?? "men"];
    collection[id] = (collection[id] ?? 0) + 1;
  }
  if (run.encounter) {
    const { group, id } = run.encounter;
    stats[group][id] = (stats[group][id] ?? 0) + 1;
  }
  return rows;
}
