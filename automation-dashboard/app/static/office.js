import * as THREE from "three";
import { OrbitControls } from "/static/vendor/OrbitControls.js";
import { CSS2DObject, CSS2DRenderer } from "/static/vendor/CSS2DRenderer.js";

const params = new URLSearchParams(location.search);
const demo = params.get("demo") === "1";
const POLL = 20000;
const DRAG = 5;

const CLUSTERS = {
  leadership: [[-8.4, -5.4], [-6.0, -5.4], [-8.4, -3.2], [-6.0, -3.2]],
  finance: [[-8.6, 0.4], [-6.4, 0.4], [-4.2, 0.4], [-2.0, 0.4], [-8.6, 2.3], [-6.4, 2.3], [-4.2, 2.3]],
  shop: [[1.6, 0.4], [3.8, 0.4], [6.0, 0.4], [8.2, 0.4], [1.6, 2.3], [3.8, 2.3], [6.0, 2.3]],
  marketing: [[-8.6, 4.8], [-6.4, 4.8], [-4.2, 4.8], [-2.0, 4.8]],
  personal: [[0.4, 4.8]],
};
const OPEN_DESKS = [[1.2, 4.4], [3.0, 4.4]];
const BENCH = [[5.8, -1.85], [7.4, -1.85], [9.0, -1.85]];

const host = document.getElementById("view");
const card = document.getElementById("card");
let tv = params.get("tv") === "1";
let latest = null;
let hovered = null;
const byId = new Map();
const actors = new Map();

if (demo) {
  document.getElementById("modeDemo").classList.add("on");
  const pill = document.getElementById("modePill");
  pill.textContent = "SAMPLE";
  pill.className = "pill sample";
  document.getElementById("sample").hidden = false;
} else {
  document.getElementById("modeLive").classList.add("on");
}
if (tv) document.body.classList.add("tv");

function tickClock() {
  document.getElementById("clock").textContent = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", weekday: "short", hour: "numeric", minute: "2-digit", hour12: true,
  }).format(new Date()) + " ET";
}
tickClock();
setInterval(tickClock, 1000);

function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}
function chatUrl(bot) {
  if (!bot || !bot.agentId) return "";
  return "grokbot://app/v1/agent?id=" + encodeURIComponent(bot.agentId);
}
function touchLike(pointerType) {
  return pointerType === "touch" || window.matchMedia("(hover: none)").matches;
}
function openChat(bot) {
  if (tv) return;
  const url = chatUrl(bot);
  if (url) window.location.href = url;
}
function activate(bot, pointerType, x, y) {
  if (tv || !bot) return;
  if (touchLike(pointerType)) showCard(bot, x, y, true);
  else openChat(bot);
}
function statusClass(bot) {
  if (bot.quiet && bot.status !== "waiting_on_luke" && bot.status !== "error") return "quiet";
  return bot.status || "none";
}
function plateLabel(bot) {
  if (bot.quiet && bot.status !== "waiting_on_luke" && bot.status !== "error") return "Quiet";
  if (bot.stale && bot.status === "working") return "Working";
  if (bot.status === "none") return "Idle";
  return bot.status_label || "Idle";
}

function showCard(bot, x, y, pin) {
  if (tv || !bot) return;
  hovered = bot.id;
  const link = bot.link ? `<p><a href="${esc(bot.link)}" target="_blank" rel="noopener">Open link</a></p>` : "";
  const detail = bot.detail ? `<p>${esc(bot.detail)}</p>` : "";
  const task = bot.task ? esc(bot.task) : "No task yet";
  const go = chatUrl(bot) ? `<button type="button" class="go">Open chat →</button>` : "";
  card.innerHTML = `<h3>${esc(bot.name)}</h3><div class="dept">${esc(bot.department)}</div><span class="tag ${esc(bot.status)}">${esc(plateLabel(bot))}</span><p>${task}</p>${detail}<p>Last heard ${esc(bot.updated_label || "no report yet")}</p>${link}${go}`;
  const button = card.querySelector(".go");
  if (button) button.addEventListener("click", (ev) => { ev.stopPropagation(); openChat(bot); });
  card.hidden = false;
  card.dataset.pin = pin ? "1" : "";
  const width = card.offsetWidth;
  const height = card.offsetHeight;
  let left = Math.min(x + 12, window.innerWidth - width - 8);
  if (left < 8) left = 8;
  let top = y + 12;
  if (top + height > window.innerHeight - 8) top = Math.max(8, y - height - 12);
  card.style.left = left + "px";
  card.style.top = top + "px";
}
function hideCard(force) {
  if (!force && card.dataset.pin === "1") return;
  card.hidden = true;
  card.dataset.pin = "";
  hovered = null;
}
document.addEventListener("pointerdown", (ev) => {
  if (card.hidden) return;
  if (ev.target.closest(".card") || ev.target.closest(".plate") || ev.target.closest(".rows") || ev.target.closest(".roster")) return;
  hideCard(true);
});

function rowButton(bot) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.innerHTML = `<i class="dot ${esc(bot.status)}"></i>${esc(bot.name)}<span class="task">${esc(bot.task || plateLabel(bot))}</span>`;
  if (bot.quiet) btn.classList.add("quiet-row");
  wirePress(btn, bot);
  return btn;
}
function wirePress(el, bot) {
  let down = null;
  el.addEventListener("pointerdown", (ev) => {
    down = { x: ev.clientX, y: ev.clientY, type: ev.pointerType };
  });
  el.addEventListener("pointerup", (ev) => {
    if (!down) return;
    const dx = ev.clientX - down.x;
    const dy = ev.clientY - down.y;
    const type = down.type;
    down = null;
    if (dx * dx + dy * dy > DRAG * DRAG) return;
    activate(bot, type, ev.clientX, ev.clientY);
  });
  el.addEventListener("mouseenter", (ev) => {
    if (tv || !window.matchMedia("(hover: hover)").matches) return;
    showCard(bot, ev.clientX, ev.clientY, false);
  });
}

function fillList(id, bots, empty) {
  const ul = document.getElementById(id);
  ul.replaceChildren();
  if (!bots.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = empty;
    ul.appendChild(p);
    return;
  }
  bots.forEach((bot) => ul.appendChild(rowButton(bot)));
}

function paint(data) {
  latest = data;
  byId.clear();
  data.bots.forEach((bot) => byId.set(bot.id, bot));
  fillList("needs", data.bots.filter((b) => b.status === "waiting_on_luke"), "Nobody waiting.");
  fillList("stuck", data.bots.filter((b) => b.status === "error"), "None stuck.");
  fillList("quiet", data.bots.filter((b) => b.quiet && b.status !== "waiting_on_luke" && b.status !== "error"), "Nobody has gone quiet.");
  const roster = document.getElementById("roster");
  roster.replaceChildren();
  data.departments.forEach((dept) => {
    const block = document.createElement("section");
    block.className = "team";
    const h = document.createElement("h3");
    h.textContent = dept.name;
    block.appendChild(h);
    const ul = document.createElement("div");
    ul.className = "roster";
    (dept.bots || []).forEach((bot) => ul.appendChild(rowButton(bot)));
    block.appendChild(ul);
    roster.appendChild(block);
  });
  const activity = document.getElementById("activity");
  activity.replaceChildren();
  const rows = data.activity || [];
  if (!rows.length) {
    const p = document.createElement("p");
    p.className = "empty";
    p.textContent = "No status posts yet.";
    activity.appendChild(p);
  } else {
    rows.forEach((row) => {
      const li = document.createElement("li");
      li.innerHTML = `<time>${esc(row.at_label)}</time><br><b>${esc(row.short || row.name)}</b> ${esc(row.task)}`;
      activity.appendChild(li);
    });
  }
  if (office) office.sync(data.bots);
  if (hovered && byId.has(hovered) && !card.hidden) {
    const bot = byId.get(hovered);
    const rect = card.getBoundingClientRect();
    showCard(bot, rect.left, rect.top, card.dataset.pin === "1");
  }
}

let office = null;
let controlsRef = null;
function boot3d() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  } catch (err) {
    document.getElementById("glerr").hidden = false;
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.setClearColor(0xd7e4f2);
  renderer.shadowMap.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xd7e4f2, 28, 48);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  camera.position.set(13.5, 11.5, 13.2);

  const labels = new CSS2DRenderer();
  labels.domElement.style.position = "absolute";
  labels.domElement.style.inset = "0";
  labels.domElement.style.pointerEvents = "none";
  host.appendChild(labels.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.set(0.2, 0.4, 0.2);
  controls.enableDamping = true;
  controls.maxPolarAngle = Math.PI / 2.05;
  controls.minPolarAngle = 0.42;
  controls.minDistance = 7;
  controls.maxDistance = 30;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.45;
  let resumeSpin = 0;
  controls.addEventListener("start", () => { if (!tv) controls.autoRotate = false; });
  controls.addEventListener("end", () => { resumeSpin = performance.now() + 3500; });

  scene.add(new THREE.HemisphereLight(0xf7fbff, 0xd5deea, 1.05));
  const sun = new THREE.DirectionalLight(0xffffff, 1.35);
  sun.position.set(7, 16, 9);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x9ec4ef, 0.35);
  rim.position.set(-8, 6, -4);
  scene.add(rim);

  const floorMat = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.92 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(22, 0.2, 16), floorMat);
  floor.position.y = -0.1;
  floor.receiveShadow = true;
  scene.add(floor);
  const edge = new THREE.Mesh(
    new THREE.BoxGeometry(22.2, 0.12, 16.2),
    new THREE.MeshStandardMaterial({ color: 0x00458c }),
  );
  edge.position.y = -0.22;
  scene.add(edge);

  function lowWall(w, h, d, x, y, z) {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, d),
      new THREE.MeshStandardMaterial({ color: 0xf7f9fc, roughness: 0.8 }),
    );
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(w + 0.04, 0.06, d + 0.04),
      new THREE.MeshStandardMaterial({ color: 0x00458c }),
    );
    cap.position.set(x, y + h / 2, z);
    scene.add(cap);
  }
  lowWall(22, 0.72, 0.12, 0, 0.36, -7.94);
  lowWall(22, 0.72, 0.12, 0, 0.36, 7.94);
  lowWall(0.12, 0.72, 16, -10.94, 0.36, 0);
  lowWall(0.12, 0.72, 16, 10.94, 0.36, 0);

  buildLukeOffice(scene);

  const deskGeo = new THREE.BoxGeometry(1.25, 0.08, 0.68);
  const legGeo = new THREE.BoxGeometry(0.08, 0.7, 0.08);
  const topMat = new THREE.MeshStandardMaterial({ color: 0xfbfcfe, roughness: 0.45 });
  const legMat = new THREE.MeshStandardMaterial({ color: 0x8aa0b8, metalness: 0.2, roughness: 0.4 });
  const monitorGeo = new THREE.BoxGeometry(0.62, 0.4, 0.05);
  const standGeo = new THREE.BoxGeometry(0.08, 0.18, 0.08);
  const bezel = new THREE.MeshStandardMaterial({ color: 0x1c2836, roughness: 0.4 });
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x00458c, roughness: 0.55 });
  const seatGeo = new THREE.BoxGeometry(0.42, 0.08, 0.42);
  const backGeo = new THREE.BoxGeometry(0.42, 0.42, 0.08);

  function addDesk(x, z) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    const top = new THREE.Mesh(deskGeo, topMat);
    top.position.y = 0.74;
    top.castShadow = true;
    top.receiveShadow = true;
    group.add(top);
    [[-0.52, -0.24], [0.52, -0.24], [-0.52, 0.24], [0.52, 0.24]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, legMat);
      leg.position.set(lx, 0.35, lz);
      leg.castShadow = true;
      group.add(leg);
    });
    const stand = new THREE.Mesh(standGeo, bezel);
    stand.position.set(0, 0.9, -0.22);
    group.add(stand);
    const screen = new THREE.Mesh(monitorGeo, new THREE.MeshStandardMaterial({
      color: 0x102033, emissive: 0x16324f, emissiveIntensity: 0.4, roughness: 0.3,
    }));
    screen.position.set(0, 1.12, -0.22);
    group.add(screen);
    const seat = new THREE.Mesh(seatGeo, chairMat);
    seat.position.set(0, 0.46, 0.52);
    seat.castShadow = true;
    group.add(seat);
    const back = new THREE.Mesh(backGeo, chairMat);
    back.position.set(0, 0.74, 0.7);
    back.castShadow = true;
    group.add(back);
    const mark = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0xd71920, emissive: 0xd71920, emissiveIntensity: 1 }),
    );
    mark.position.set(0.34, 1.42, -0.22);
    mark.visible = false;
    group.add(mark);
    scene.add(group);
    return { group, screen, mark, seat: new THREE.Vector3(x, 0, z + 0.52) };
  }

  function nameplate(text, sub, cls) {
    const el = document.createElement("div");
    el.className = "plate " + (cls || "");
    el.innerHTML = `<b>${esc(text)}</b><em>${esc(sub || "")}</em>`;
    const obj = new CSS2DObject(el);
    obj.position.set(0, 1.42, 0);
    return { el, obj };
  }

  OPEN_DESKS.forEach(([x, z]) => {
    const desk = addDesk(x, z);
    const plate = nameplate("Open desk", "Spare", "open");
    plate.el.style.pointerEvents = "none";
    desk.group.add(plate.obj);
  });

  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(3.6, 0.12, 0.48),
    new THREE.MeshStandardMaterial({ color: 0x8d6a45, roughness: 0.7 }),
  );
  bench.position.set(7.4, 0.42, -1.85);
  bench.castShadow = true;
  bench.receiveShadow = true;
  scene.add(bench);
  const benchLegs = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 0.36, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x5c4632 }),
  );
  benchLegs.position.set(7.4, 0.18, -1.85);
  scene.add(benchLegs);

  const made = [];
  function addBot(bot, slot) {
    const desk = addDesk(slot[0], slot[1]);
    const shirt = new THREE.Color(bot.look && bot.look.shirt ? bot.look.shirt : "#00458C");
    const skin = new THREE.Color(bot.look && bot.look.skin ? bot.look.skin : "#e0ac69");
    const person = new THREE.Group();
    person.userData.botId = bot.id;
    const cloth = new THREE.MeshStandardMaterial({ color: shirt, roughness: 0.62 });
    const skinMat = new THREE.MeshStandardMaterial({ color: skin, roughness: 0.5 });
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 0.22), cloth);
    torso.position.y = 0.78;
    torso.castShadow = true;
    person.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), skinMat);
    head.position.y = 1.12;
    head.castShadow = true;
    person.add(head);
    const armGeo = new THREE.BoxGeometry(0.1, 0.28, 0.1);
    function armPivot(x) {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.92, 0.08);
      const mesh = new THREE.Mesh(armGeo, cloth);
      mesh.position.y = -0.12;
      mesh.castShadow = true;
      pivot.add(mesh);
      person.add(pivot);
      return pivot;
    }
    const armL = armPivot(-0.24);
    const armR = armPivot(0.24);
    person.traverse((obj) => { if (obj.isMesh) obj.userData.botId = bot.id; });
    person.position.copy(desk.seat);
    person.rotation.y = Math.PI;
    scene.add(person);
    const plate = nameplate(bot.short || bot.name, plateLabel(bot), statusClass(bot));
    plate.obj.position.y = 1.42 + (made.length % 2) * 0.38;
    person.add(plate.obj);
    scene.add(desk.group);
    const actor = { bot, desk, person, arms: [armL, armR], cloth, skinMat, plate, home: desk.seat.clone() };
    bindPlate(plate.el, actor);
    actors.set(bot.id, actor);
    made.push(actor);
  }

  function bindPlate(el, actor) {
    let down = null;
    el.addEventListener("pointerdown", (ev) => {
      down = { x: ev.clientX, y: ev.clientY, type: ev.pointerType };
    });
    el.addEventListener("pointerup", (ev) => {
      if (!down) return;
      const dx = ev.clientX - down.x;
      const dy = ev.clientY - down.y;
      const type = down.type;
      down = null;
      if (dx * dx + dy * dy > DRAG * DRAG) return;
      ev.stopPropagation();
      activate(actor.bot, type, ev.clientX, ev.clientY);
    });
    el.addEventListener("mouseenter", (ev) => {
      if (tv || !window.matchMedia("(hover: hover)").matches) return;
      showCard(actor.bot, ev.clientX, ev.clientY, false);
    });
  }

  let benchUse = 0;
  function goalFor(actor) {
    if (actor.bot.status === "waiting_on_luke") {
      const slot = BENCH[Math.min(benchUse, BENCH.length - 1)];
      benchUse += 1;
      return new THREE.Vector3(slot[0], 0.22, slot[1]);
    }
    return actor.home;
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let press = null;
  renderer.domElement.addEventListener("pointerdown", (ev) => {
    press = { x: ev.clientX, y: ev.clientY, type: ev.pointerType };
  });
  renderer.domElement.addEventListener("pointerup", (ev) => {
    if (!press) return;
    const dx = ev.clientX - press.x;
    const dy = ev.clientY - press.y;
    const type = press.type;
    press = null;
    if (dx * dx + dy * dy > DRAG * DRAG) return;
    const id = pick(ev);
    if (id && byId.has(id)) activate(byId.get(id), type, ev.clientX, ev.clientY);
  });
  renderer.domElement.addEventListener("pointermove", (ev) => {
    if (tv || ev.pointerType !== "mouse" || !window.matchMedia("(hover: hover)").matches) return;
    const id = pick(ev);
    if (!id) {
      if (card.dataset.pin !== "1") hideCard(true);
      return;
    }
    const bot = byId.get(id);
    if (bot) showCard(bot, ev.clientX, ev.clientY, false);
  });
  function pick(ev) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(scene.children, true);
    for (const hit of hits) {
      let obj = hit.object;
      while (obj) {
        if (obj.userData && obj.userData.botId) return obj.userData.botId;
        obj = obj.parent;
      }
    }
    return "";
  }

  function resize() {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    labels.setSize(w, h);
  }
  const watcher = new ResizeObserver(resize);
  watcher.observe(host);
  resize();

  function applyTv() {
    controls.autoRotate = true;
    controls.enableRotate = !tv;
    controls.enableZoom = !tv;
    controls.enablePan = false;
    if (tv) hideCard(true);
  }

  const clock = new THREE.Clock();
  function frame() {
    const t = clock.getElapsedTime();
    if (!tv && resumeSpin && performance.now() > resumeSpin) {
      controls.autoRotate = true;
      resumeSpin = 0;
    }
    benchUse = 0;
    actors.forEach((actor) => {
      const goal = goalFor(actor);
      actor.person.position.lerp(goal, 0.08);
      const dist = actor.person.position.distanceTo(goal);
      const bob = dist > 0.08 ? Math.abs(Math.sin(t * 8)) * 0.05 : 0;
      actor.person.position.y = goal.y + bob;
      actor.person.rotation.y = Math.PI;
      const bot = actor.bot;
      const working = bot.status === "working" && !bot.stale && !bot.quiet;
      actor.arms[0].rotation.x = working ? Math.sin(t * 8) * 0.55 : 0.15;
      actor.arms[1].rotation.x = working ? Math.sin(t * 8 + 1.2) * 0.55 : 0.15;
      const screen = actor.desk.screen.material;
      if (bot.status === "error") {
        screen.emissive.setHex(0xd71920);
        screen.emissiveIntensity = 0.7;
      } else if (working) {
        screen.emissive.setHex(0x3dff9a);
        screen.emissiveIntensity = 0.45 + Math.sin(t * 3 + actor.home.x) * 0.35;
      } else if (bot.stale) {
        screen.emissive.setHex(0x245c40);
        screen.emissiveIntensity = 0.12;
      } else {
        screen.emissive.setHex(0x1a3c5c);
        screen.emissiveIntensity = bot.status === "waiting_on_luke" ? 0.05 : 0.22;
      }
      actor.desk.mark.visible = bot.status === "error";
      const dim = bot.quiet ? 0.38 : (bot.stale ? 0.62 : 1);
      actor.cloth.transparent = dim < 1;
      actor.skinMat.transparent = dim < 1;
      actor.cloth.opacity = dim;
      actor.skinMat.opacity = dim;
      const cls = statusClass(bot);
      actor.plate.el.className = "plate " + cls + (bot.quiet ? " quiet" : "");
      actor.plate.el.innerHTML = `<b>${esc(bot.short || bot.name)}</b><em>${esc(plateLabel(bot))}</em>`;
    });
    controls.update();
    renderer.render(scene, camera);
    labels.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  office = {
    sync(bots) {
      const known = new Set(actors.keys());
      const fresh = bots.filter((bot) => !known.has(bot.id));
      fresh.forEach((bot) => {
        const cluster = CLUSTERS[bot.department_id] || [];
        const used = [...actors.values()].filter((a) => a.bot.department_id === bot.department_id).length;
        const slot = cluster[used] || [0, 0];
        addBot(bot, slot);
      });
      bots.forEach((bot) => {
        const actor = actors.get(bot.id);
        if (actor) actor.bot = bot;
      });
    },
  };

  controlsRef = controls;
  applyTv();
  return office;
}

function buildLukeOffice(scene) {
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xc5e4ff, transparent: true, opacity: 0.22, roughness: 0.05, metalness: 0.05,
  });
  const frame = new THREE.MeshStandardMaterial({ color: 0x00458c, metalness: 0.3, roughness: 0.4 });
  const cx = 7.3;
  const cz = -4.7;
  const hw = 2.15;
  const hd = 1.55;
  function pane(w, h, x, y, z, rot) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), glass);
    mesh.position.set(x, y, z);
    mesh.rotation.y = rot || 0;
    scene.add(mesh);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.06, 0.08), frame);
    bar.position.set(x, y + h / 2, z);
    bar.rotation.y = rot || 0;
    scene.add(bar);
  }
  pane(hw * 2, 1.7, cx, 0.85, cz - hd, 0);
  pane(hd * 2, 1.7, cx - hw, 0.85, cz, Math.PI / 2);
  pane(hd * 2, 1.7, cx + hw, 0.85, cz, Math.PI / 2);
  pane(1.35, 1.7, cx - 1.15, 0.85, cz + hd, 0);
  pane(1.35, 1.7, cx + 1.15, 0.85, cz + hd, 0);
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(hw * 2 - 0.2, 0.02, hd * 2 - 0.2),
    new THREE.MeshStandardMaterial({ color: 0xdce8f5 }),
  );
  rug.position.set(cx, 0.01, cz);
  rug.receiveShadow = true;
  scene.add(rug);
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.08, 0.65),
    new THREE.MeshStandardMaterial({ color: 0xfbfcfe }),
  );
  desk.position.set(cx, 0.74, cz - 0.2);
  desk.castShadow = true;
  scene.add(desk);
  const sign = document.createElement("div");
  sign.className = "plate open";
  sign.style.pointerEvents = "none";
  sign.innerHTML = "<b>Luke</b><em>Office</em>";
  const label = new CSS2DObject(sign);
  label.position.set(cx, 1.7, cz);
  scene.add(label);
}

try {
  office = boot3d();
} catch (err) {
  document.getElementById("glerr").hidden = false;
}

function applyTvMode() {
  document.body.classList.toggle("tv", tv);
  document.getElementById("tvBtn").classList.toggle("on", tv);
  if (controlsRef) {
    controlsRef.autoRotate = true;
    controlsRef.enableRotate = !tv;
    controlsRef.enableZoom = !tv;
    controlsRef.enablePan = false;
  }
  if (tv) hideCard(true);
}
document.getElementById("tvBtn").addEventListener("click", async () => {
  tv = !tv;
  applyTvMode();
  if (tv && document.documentElement.requestFullscreen) {
    try { await document.documentElement.requestFullscreen(); } catch (err) { /* kiosk browsers vary */ }
  } else if (!tv && document.fullscreenElement && document.exitFullscreen) {
    try { await document.exitFullscreen(); } catch (err) { /* already exited */ }
  }
});
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && tv) {
    tv = false;
    applyTvMode();
  }
});

async function refresh() {
  try {
    const res = await fetch("/api/office" + (demo ? "?demo=1" : ""), { cache: "no-store" });
    if (!res.ok) throw new Error(String(res.status));
    paint(await res.json());
  } catch (err) {
    const activity = document.getElementById("activity");
    if (activity && !activity.childElementCount) {
      activity.innerHTML = '<li>Can\'t reach the office. Retrying.</li>';
    }
  }
}
refresh();
setInterval(refresh, POLL);
