import "./version.js";
import { BIKERS, CATS, ITEMS, MEN, PEOPLE, STUDENTS, TUNING, UFOS, WOMEN, chargeLevel, getStrength, setTable, simulateThrow, recordResult } from "./rules.js";
import { drawRoom, drawFlight, drawResultArt, itemIcon, creatureIcon, onTable } from "./art.js";

const $ = id => document.getElementById(id);
const game = $("game");
const scene = $("scene");
const canvas = $("art");
const charge = $("charge");
const chargeBar = $("charge-bar");
const flightLabel = $("flight-label");
const ctx = canvas.getContext("2d");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const number = new Intl.NumberFormat("ja-JP");
const SAVE_KEY = "chabudai-dopaa.save.v1";
const screens = ["room", "flight", "result", "records", "options"];
const titles = { result: "result-title", records: "records-title", options: "options-title" };
const collections = { men: MEN, cats: CATS, women: WOMEN, students: STUDENTS, bikes: BIKERS, ufos: UFOS };
const hitBadges = { men: "bonus", women: "women-bonus", students: "students-bonus" };

function freshSave() {
  return {
    throws: 0, playMs: 0, taps: 0, items: 0, distance: 0, records: {}, sound: false,
    scoreTotal: 0, scoreBest: 0,
    men: {}, cats: {}, women: {}, students: {}, bikes: {}, ufos: {},
  };
}

function readSave() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    return saved ? { ...freshSave(), ...JSON.parse(saved) } : freshSave();
  } catch {
    $("storage-warning").hidden = false;
    return null;
  }
}

let stats = readSave() ?? freshSave();
let visibleSince = document.hidden ? null : performance.now();

function commit(update) {
  const time = performance.now();
  const elapsed = visibleSince === null ? 0 : Math.max(0, time - visibleSince);
  if (visibleSince !== null) visibleSince = time;
  stats = readSave() ?? stats;
  stats.playMs += elapsed;
  update?.(stats);
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(stats));
  } catch {
    $("storage-warning").hidden = false;
  }
}

let screen = "room";
let sessionRecorded = false;
let load = [];
let flight = null;
let flightStart = 0;
let encounterAnnounced = false;
let nextSoundEvent = 0;
let lastLandingSound = -Infinity;
let roomFrame = -Infinity;
let raf = 0;
let hintTimer = 0;
let pointer = null;
let liveMeters = [];
let audio;

function tone(from, to, duration, volume, kind = "triangle", delay = 0) {
  if (!stats.sound || audio?.state !== "running") return;
  const start = audio.currentTime + delay;
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  oscillator.type = kind;
  oscillator.frequency.setValueAtTime(from, start);
  oscillator.frequency.exponentialRampToValueAtTime(to, start + duration);
  gain.gain.setValueAtTime(.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + .017);
  gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(audio.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + .015);
}

async function readyAudio() {
  if (!stats.sound) return;
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    audio ??= new Audio();
    if (audio.state === "suspended") await audio.resume();
  } catch {
    // The game remains playable if the browser blocks audio.
  }
}

function show(next) {
  if (!sessionRecorded && (next === "records" || next === "options")) return;
  screen = next;
  game.dataset.screen = next;
  scene.hidden = next !== "room" && next !== "flight";
  for (const id of screens) $(id).hidden = id !== next;
  window.scrollTo(0, 0);
  if (titles[next]) $(titles[next]).focus({ preventScroll: true });
  if (!scene.hidden) queueDraw();
}

function armHint() {
  clearTimeout(hintTimer);
  if (sessionRecorded || !$("hint").hidden) return;
  hintTimer = setTimeout(() => {
    if (screen === "room") {
      if (pointer) armHint();
      else $("hint").hidden = false;
    }
  }, TUNING.hintDelayMs);
}

function enterRoom() {
  stats = readSave() ?? stats;
  load = setTable(stats.throws === 0);
  $("room-items").textContent = load.map(id => ITEMS[id].name).join(" ・ ");
  scene.setAttribute("aria-label", "ちゃぶ台の間。上にスワイプ。キーボードでは上矢印またはスペースで投げます。");
  $("hint").hidden = true;
  charge.hidden = true;
  armHint();
  roomFrame = -Infinity;
  show("room");
}

function prepareLiveDisplay() {
  liveMeters = flight.rows.map(({ id }) => {
    const entry = document.createElement("li");
    const reading = document.createElement("span");
    entry.style.setProperty("--chip", ITEMS[id].color);
    reading.textContent = "0m";
    entry.append(`${ITEMS[id].name} `, reading);
    return { entry, reading, value: 0, resting: false };
  });
  $("live-distances").replaceChildren(...liveMeters.map(meter => meter.entry));
}

function startThrow(strength, charged = false) {
  if (screen !== "room") return;
  clearTimeout(hintTimer);
  $("hint").hidden = true;
  flight = simulateThrow(load, strength);
  flightStart = performance.now();
  encounterAnnounced = false;
  charge.hidden = true;
  flightLabel.textContent = charged ? "チャージ投げ" : "飛行中";
  flightLabel.classList.toggle("special", charged);
  nextSoundEvent = 0;
  lastLandingSound = -Infinity;
  prepareLiveDisplay();
  scene.setAttribute("aria-label", flightLabel.textContent);
  show("flight");
  void readyAudio().then(() => {
    if (screen !== "flight") return;
    tone(480 + strength * 220, 75, .28, .12, "sawtooth");
    tone(93, 38, .16, .15, "sine");
  });
}

function playFlightSound(elapsed) {
  const frame = elapsed / flight.duration * (flight.frames.length - 1);
  while (nextSoundEvent < flight.events.length && flight.events[nextSoundEvent].tick <= frame) {
    const event = flight.events[nextSoundEvent];
    nextSoundEvent += 1;
    if (event.type === "hit") {
      tone(410, 270, .14, .13);
      tone(670, 480, .19, .10, "triangle", .12);
    } else if (elapsed - lastLandingSound > 84) {
      lastLandingSound = elapsed;
      const base = event.id === "table" ? 110 : 330;
      tone(base, base * .45, .10, event.hard ? .10 : .065);
    }
  }
}

function resizeCanvas() {
  const width = scene.clientWidth;
  const height = scene.clientHeight;
  const ratio = Math.min(2, devicePixelRatio || 1);
  const pixelsWide = Math.round(width * ratio);
  const pixelsHigh = Math.round(height * ratio);
  if (canvas.width !== pixelsWide || canvas.height !== pixelsHigh) {
    canvas.width = pixelsWide;
    canvas.height = pixelsHigh;
  }
  ctx.setTransform(pixelsWide / width, 0, 0, pixelsHigh / height, 0, 0);
  return { width, height };
}

function updateCharge(now) {
  const aiming = pointer?.onTable && !pointer.multitouch;
  const held = aiming ? (pointer.motionAt ?? now) - pointer.time : 0;
  charge.hidden = held < TUNING.chargeGaugeMs;
  if (charge.hidden) return 0;
  const progress = chargeLevel(held);
  chargeBar.value = progress;
  $("charge-status").textContent = progress === 1 ? "チャージ完了！" : "チャージ中";
  return progress;
}

function draw(now) {
  raf = 0;
  if (scene.hidden || document.hidden) return;
  if (screen === "room") {
    if (now - roomFrame >= 33) {
      const { width, height } = resizeCanvas();
      drawRoom(ctx, width, height, load, now, reducedMotion.matches, updateCharge(now));
      roomFrame = now;
    }
  } else {
    const elapsed = now - flightStart;
    if (elapsed >= flight.resultAt) {
      finishThrow();
      return;
    }
    if (flight.encounter && elapsed >= flight.encounter.startAt && !encounterAnnounced) {
      encounterAnnounced = true;
      flightLabel.textContent = flight.encounter.title;
      flightLabel.classList.add("special");
      scene.setAttribute("aria-label", flightLabel.textContent);
      if (flight.encounter.group === "ufos") tone(410, 850, .37, .085, "sine");
      else if (flight.encounter.group === "bikes") tone(135, 260, .36, .071, "sawtooth");
      else {
        tone(500, 715, .15, .085);
        tone(640, 400, .23, .075, "triangle", .10);
      }
    }
    const { width, height } = resizeCanvas();
    const poses = drawFlight(ctx, width, height, flight, elapsed, reducedMotion.matches);
    for (const [index, pose] of poses.entries()) {
      const meter = liveMeters[index];
      const distance = Math.round(pose.x);
      if (meter.value !== distance) {
        meter.value = distance;
        meter.reading.textContent = `${distance}m`;
      }
      if (meter.resting !== pose.resting) {
        meter.resting = pose.resting;
        meter.entry.classList.toggle("landed", pose.resting);
      }
    }
    playFlightSound(elapsed);
  }
  queueDraw();
}

function queueDraw() {
  if (!raf && !document.hidden) raf = requestAnimationFrame(draw);
}

function makeHeading(label, drawIcon, badges = []) {
  const header = document.createElement("div");
  header.className = "item-main";
  const image = document.createElement("canvas");
  image.className = "item-icon";
  image.width = 54;
  image.height = 54;
  image.setAttribute("aria-hidden", "true");
  drawIcon(image);
  const text = document.createElement("div");
  text.className = "item-text";
  const name = document.createElement("strong");
  name.className = "item-name";
  name.textContent = label;
  text.append(name);
  if (badges.length) {
    const group = document.createElement("span");
    group.className = "badges";
    for (const [label, style] of badges) {
      const mark = document.createElement("span");
      mark.className = style;
      mark.textContent = label;
      group.append(mark);
    }
    text.append(group);
  }
  header.append(image, text);
  return header;
}

function makeItemHeading(id, badges = []) {
  return makeHeading(ITEMS[id].name, canvas => itemIcon(canvas, id), badges);
}

function span(label, className = "") {
  const node = document.createElement("span");
  node.className = className;
  node.textContent = label;
  return node;
}

function renderHitBonuses(hits) {
  for (const [group, key] of Object.entries(hitBadges)) {
    const matches = hits.filter(({ id }) => (PEOPLE[id].group ?? "men") === group);
    const sum = matches.reduce((points, { id }) => points + PEOPLE[id].bonus, 0);
    $(`${key}-row`).hidden = group === "men" ? sum < 1 : matches.length === 0;
    $(`${key}-score`).textContent = `+${number.format(sum)}点`;
    const detail = $(`${key}-detail`);
    detail.hidden = matches.length === 0;
    detail.textContent = matches.map(({ id, hit }) => {
      const person = PEOPLE[id];
      const item = ITEMS[hit.item].name;
      const moment = hit.breeze ? `${person.name}のそばを${item}が通過` : `${person.name}に${item}が当たった`;
      return `${moment}（+${person.bonus}点）`;
    }).join(" ／ ");
  }
}

function renderEncounter(encounter) {
  $("encounter-row").hidden = !encounter;
  if (!encounter) return;
  const { group, id, name, bonus, item, extra, person } = encounter;
  const title = $("encounter-title");
  const detail = $("encounter-detail");
  const amount = $("encounter-score");
  if (id === "collect") {
    title.textContent = "UFO回収ボーナス";
    detail.textContent = `${PEOPLE[person].name}を持ち物ごと回収`;
  } else if (group === "cats") {
    title.textContent = "猫ボーナス";
    detail.textContent = `${name}が${ITEMS[item].name}を転がした（+${extra}m）`;
  } else {
    title.textContent = group === "ufos" ? `UFO・${name}` : name;
    detail.textContent = `${ITEMS[item].name}の飛距離が伸びた`;
  }
  amount.textContent = bonus ? `+${number.format(bonus)}点` : `+${extra}m`;
  amount.classList.toggle("distance-extra", !bonus);
}

function finishThrow() {
  if (screen !== "flight" || !flight) return;
  const run = flight;
  flight = null;
  let rows;
  commit(data => {
    rows = recordResult(data, run);
  });
  sessionRecorded = true;
  $("result-items").replaceChildren(...rows.map(row => {
    const entry = document.createElement("li");
    entry.className = "result-item";
    const badges = [];
    if (row.discovered) badges.push(["New Item!", "badge"]);
    if (row.best) badges.push(["New Record!", "badge record"]);
    entry.append(
      makeItemHeading(row.id, badges),
      span(`${number.format(row.distance)}m`, "measure"),
      span(`${number.format(row.points)}点`, "points"),
    );
    return entry;
  }));
  $("total-score").textContent = number.format(run.total);
  renderHitBonuses(run.hits);
  renderEncounter(run.encounter);
  const firstHit = run.hits[0];
  const longest = rows.reduce((leader, row) => row.distance > leader.distance ? row : leader);
  if (run.encounter) $("result-line").textContent = run.encounter.reaction;
  else if (firstHit) $("result-line").textContent = PEOPLE[firstHit.id].reaction;
  else if (longest.distance <= 18) $("result-line").textContent = "ちゃぶ台、ほぼその場で一回転。";
  else if (longest.id === "sticks") $("result-line").textContent = "箸だけ先に帰った。";
  else $("result-line").textContent = `${ITEMS[longest.id].name}が一番遠くまで飛んだ！`;
  drawResultArt($("result-art"), firstHit?.id, run.encounter);
  show("result");
}

function formatTime(ms) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60) % 60;
  const hours = Math.floor(seconds / 3600);
  return `${hours ? `${number.format(hours)}時間` : ""}${hours || minutes ? `${minutes}分` : ""}${seconds % 60}秒`;
}

function refreshStats() {
  $("stat-time").textContent = formatTime(stats.playMs);
  $("stat-taps").textContent = `${number.format(stats.taps)}回`;
  $("stat-items").textContent = `${number.format(stats.items)}個`;
  $("stat-distance").textContent = `${number.format(stats.distance)}m`;
  $("stat-score-total").textContent = `${number.format(stats.scoreTotal)}点`;
  $("stat-score-best").textContent = `${number.format(stats.scoreBest)}点`;
}

function renderCreatures(group) {
  const data = collections[group];
  const entries = Object.entries(data).filter(([id]) => stats[group][id] > 0);
  $(`empty-${group}`).hidden = Boolean(entries.length);
  const list = $(`record-${group}`);
  list.hidden = !entries.length;
  list.replaceChildren(...entries.map(([id, creature]) => {
    const entry = document.createElement("li");
    entry.className = "record-item creature";
    const tag = creature.rare ? [["レア", "badge record"]] : [];
    entry.append(
      makeHeading(creature.name, canvas => creatureIcon(canvas, group, id), tag),
      span(`${Object.hasOwn(hitBadges, group) ? "ボーナス" : "登場"} ${number.format(stats[group][id])}回`),
    );
    return entry;
  }));
}

function openRecords() {
  if (!sessionRecorded || screen !== "result") return;
  commit();
  refreshStats();
  $("record-items").replaceChildren(...Object.keys(ITEMS).filter(id => stats.records[id]).map(id => {
    const record = stats.records[id];
    const entry = document.createElement("li");
    entry.className = "record-item";
    entry.append(
      makeItemHeading(id),
      span(`${number.format(record.count)}回`),
      span(`最高${number.format(record.best)}m`),
    );
    return entry;
  }));
  for (const group of Object.keys(collections)) renderCreatures(group);
  show("records");
}

function updateSoundLabel() {
  $("sound").checked = stats.sound;
  $("sound-state").textContent = stats.sound ? "オン" : "オフ";
}

$("again").addEventListener("click", () => { if (screen === "result") enterRoom(); });
$("open-records").addEventListener("click", openRecords);
$("open-options").addEventListener("click", () => {
  if (!sessionRecorded || screen !== "result") return;
  stats = readSave() ?? stats;
  updateSoundLabel();
  show("options");
});
$("back-records").addEventListener("click", () => { if (screen === "records") show("result"); });
$("back-options").addEventListener("click", () => { if (screen === "options") show("result"); });
$("sound").addEventListener("change", () => {
  const enabled = $("sound").checked;
  commit(data => { data.sound = enabled; });
  updateSoundLabel();
  void readyAudio().then(() => tone(430, 530, .13, .10));
});

game.addEventListener("pointerdown", event => {
  if (event.button !== 0) return;
  if (pointer) {
    if (pointer.id !== event.pointerId) pointer.multitouch = true;
    return;
  }
  if (!event.isPrimary) return;
  pointer = {
    id: event.pointerId, x: event.clientX, y: event.clientY,
    time: performance.now(), travel: 0, motionAt: null, onTable: false, screen, multitouch: false,
  };
  if (screen === "room") {
    const { left, top, width, height } = scene.getBoundingClientRect();
    pointer.onTable = onTable(event.clientX - left, event.clientY - top, width, height);
    armHint();
    scene.setPointerCapture(event.pointerId);
  }
}, { capture: true });

window.addEventListener("pointermove", event => {
  if (event.pointerId !== pointer?.id) return;
  const travel = Math.hypot(event.clientX - pointer.x, event.clientY - pointer.y);
  pointer.travel = Math.max(pointer.travel, travel);
  if (travel >= TUNING.chargeSlopPx) pointer.motionAt ??= performance.now();
}, { passive: true });

window.addEventListener("pointerup", event => {
  if (event.pointerId !== pointer?.id) return;
  const start = pointer;
  pointer = null;
  charge.hidden = true;
  if (start.multitouch) return;
  const rise = start.y - event.clientY;
  const across = event.clientX - start.x;
  const now = performance.now();
  const held = (start.motionAt ?? now) - start.time;
  const charged = start.onTable && held >= TUNING.chargeMinMs;
  if (start.screen === "room" && screen === "room" && rise >= TUNING.swipeMinPx && rise > Math.abs(across) * .80) {
    const swipeMs = now - (charged ? (start.motionAt ?? now) : start.time);
    const power = getStrength(rise, swipeMs, scene.clientWidth);
    startThrow(power + (charged ? chargeLevel(held) * TUNING.chargeBoost : 0), charged);
  } else if (!charged && Math.max(start.travel, Math.hypot(rise, across)) < 11 && game.contains(event.target)) {
    commit(data => { data.taps += 1; });
    if (screen === "records") refreshStats();
  }
}, { capture: true });

function clearPointer() {
  pointer = null;
  charge.hidden = true;
}
window.addEventListener("pointercancel", event => {
  if (event.pointerId === pointer?.id) clearPointer();
});
scene.addEventListener("lostpointercapture", event => {
  if (event.pointerId === pointer?.id) clearPointer();
});
scene.addEventListener("contextmenu", event => event.preventDefault());
window.addEventListener("blur", clearPointer);
window.addEventListener("keydown", event => {
  if (screen !== "room" || event.repeat || !["ArrowUp", " ", "Enter"].includes(event.key)) return;
  event.preventDefault();
  startThrow(event.key === "ArrowUp" ? .58 : .42);
});

function trackVisibility() {
  if (document.hidden) {
    if (visibleSince !== null) commit();
    visibleSince = null;
    clearPointer();
  } else {
    visibleSince ??= performance.now();
    if (!scene.hidden) queueDraw();
  }
}

document.addEventListener("visibilitychange", trackVisibility);
window.addEventListener("pagehide", () => {
  if (visibleSince !== null) commit();
  visibleSince = null;
});
window.addEventListener("pageshow", trackVisibility);

setInterval(() => {
  if (visibleSince === null) return;
  commit();
  if (screen === "records") refreshStats();
}, 3000);

new ResizeObserver(() => {
  if (scene.hidden) return;
  roomFrame = -Infinity;
  queueDraw();
}).observe(scene);

$("app-version").textContent = `v${globalThis.CHABUDAI_VERSION}`;
enterRoom();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js", { updateViaCache: "none" })
    .catch(error => console.warn("Service worker registration failed", error));
}
