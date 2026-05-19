/* ═══════════════════════════════════════════════════════════
   SORTING VISUALIZER — app.js
   ═══════════════════════════════════════════════════════════ */

"use strict";

/* ── ALGORITHM DEFINITIONS ─────────────────────────────── */
const ALGOS = {

  insertion: {
    name: "Tri par Insertion",
    badge: "Insertion Sort",
    desc: "L'algorithme parcourt la liste de gauche à droite. Pour chaque élément, il le compare avec les éléments précédents et l'insère à sa bonne position — comme on trie des cartes à la main. Simple, stable, efficace pour les listes presque triées.",
    best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: true,

    generate(arr) {
      const steps = [], a = [...arr];
      for (let i = 1; i < a.length; i++) {
        const key = a[i];
        let j = i - 1;
        steps.push({
          arr: [...a], comparing: [i, j >= 0 ? j : -1], sorted: [],
          msg: `Passe ${i}: on prend <span class="hl">${key}</span> (index ${i}) pour l'insérer à sa bonne place.`
        });
        while (j >= 0 && a[j] > key) {
          steps.push({
            arr: [...a], comparing: [j + 1, j], sorted: [],
            msg: `<span class="hl">${a[j]}</span> > <span class="hl">${key}</span> → décalage de <span class="hl-swap">${a[j]}</span> vers la droite.`
          });
          a[j + 1] = a[j];
          j--;
          steps.push({
            arr: [...a], swapping: [j + 1, j + 2], sorted: [],
            msg: `Décalage effectué. La position ${j + 2} est libérée.`
          });
        }
        a[j + 1] = key;
        const sortedIdx = Array.from({ length: i + 1 }, (_, k) => k);
        steps.push({
          arr: [...a], sorted: sortedIdx,
          msg: `<span class="hl-ok">${key}</span> inséré en position ${j + 1}. Les ${i + 1} premiers éléments sont triés.`
        });
      }
      steps.push({
        arr: [...a], sorted: a.map((_, i) => i), done: true,
        msg: `<span class="hl-ok">✓ Tri terminé !</span> Tous les éléments sont en ordre croissant.`
      });
      return steps;
    }
  },

  selection: {
    name: "Tri par Sélection",
    badge: "Selection Sort",
    desc: "À chaque itération, l'algorithme cherche le minimum dans la partie non triée, puis l'échange avec le premier élément non trié. Toujours O(n²) comparaisons, mais peu d'échanges — idéal quand les écritures coûtent cher.",
    best: "O(n²)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: false,

    generate(arr) {
      const steps = [], a = [...arr];
      for (let i = 0; i < a.length - 1; i++) {
        let minIdx = i;
        const sortedSoFar = Array.from({ length: i }, (_, k) => k);
        steps.push({
          arr: [...a], comparing: [i, minIdx], sorted: sortedSoFar,
          msg: `Passe ${i + 1}: recherche du minimum dans [${a.slice(i).join(", ")}].`
        });
        for (let j = i + 1; j < a.length; j++) {
          steps.push({
            arr: [...a], comparing: [j, minIdx], sorted: sortedSoFar,
            msg: `Compare <span class="hl">${a[j]}</span> avec le min actuel <span class="hl">${a[minIdx]}</span> (index ${minIdx}).`
          });
          if (a[j] < a[minIdx]) {
            minIdx = j;
            steps.push({
              arr: [...a], comparing: [j, i], sorted: sortedSoFar,
              msg: `Nouveau minimum trouvé : <span class="hl-ok">${a[minIdx]}</span> à l'index ${minIdx}.`
            });
          }
        }
        if (minIdx !== i) {
          steps.push({
            arr: [...a], swapping: [i, minIdx], sorted: sortedSoFar,
            msg: `Échange de <span class="hl-swap">${a[i]}</span> (index ${i}) et <span class="hl-swap">${a[minIdx]}</span> (index ${minIdx}).`
          });
          [a[i], a[minIdx]] = [a[minIdx], a[i]];
        }
        steps.push({
          arr: [...a], sorted: Array.from({ length: i + 1 }, (_, k) => k),
          msg: `<span class="hl-ok">${a[i]}</span> placé à sa position finale (index ${i}).`
        });
      }
      steps.push({
        arr: [...a], sorted: a.map((_, i) => i), done: true,
        msg: `<span class="hl-ok">✓ Tri terminé !</span>`
      });
      return steps;
    }
  },

  bubble: {
    name: "Tri à Bulles",
    badge: "Bubble Sort",
    desc: "Compare des paires adjacentes et les échange si elles sont dans le mauvais ordre. Les grands éléments « remontent » comme des bulles vers la fin. Détecte les listes déjà triées en O(n) grâce au flag swapped.",
    best: "O(n)", avg: "O(n²)", worst: "O(n²)", space: "O(1)", stable: true,

    generate(arr) {
      const steps = [], a = [...arr];
      let end = a.length;
      for (let i = 0; i < a.length - 1; i++) {
        let swapped = false;
        const sortedFrom = Array.from({ length: a.length - end }, (_, k) => end + k);
        for (let j = 0; j < end - 1; j++) {
          steps.push({
            arr: [...a], comparing: [j, j + 1], sorted: sortedFrom,
            msg: `Compare <span class="hl">${a[j]}</span> et <span class="hl">${a[j + 1]}</span>.`
          });
          if (a[j] > a[j + 1]) {
            steps.push({
              arr: [...a], swapping: [j, j + 1], sorted: sortedFrom,
              msg: `<span class="hl-swap">Échange !</span> ${a[j]} > ${a[j + 1]} → la bulle ${a[j]} remonte.`
            });
            [a[j], a[j + 1]] = [a[j + 1], a[j]];
            swapped = true;
          }
        }
        end--;
        if (!swapped) {
          steps.push({
            arr: [...a], sorted: a.map((_, i) => i), done: true,
            msg: `Aucun échange dans cette passe → la liste est déjà triée !`
          });
          return steps;
        }
        steps.push({
          arr: [...a], sorted: Array.from({ length: a.length - end }, (_, k) => end + k),
          msg: `Fin de la passe ${i + 1}. <span class="hl-ok">${a[end]}</span> est à sa place finale.`
        });
      }
      steps.push({
        arr: [...a], sorted: a.map((_, i) => i), done: true,
        msg: `<span class="hl-ok">✓ Tri terminé !</span>`
      });
      return steps;
    }
  },

  quick: {
    name: "Tri Rapide (QuickSort)",
    badge: "QuickSort",
    desc: "Stratégie diviser-pour-régner : on choisit un pivot, on réorganise les éléments (petits à gauche, grands à droite), puis on répète récursivement sur chaque partition. Très rapide en pratique, O(n log n) en moyenne.",
    best: "O(n log n)", avg: "O(n log n)", worst: "O(n²)", space: "O(log n)", stable: false,

    generate(arr) {
      const steps = [], a = [...arr];
      const sortedSet = new Set();

      function qs(lo, hi) {
        if (lo >= hi) {
          if (lo >= 0 && lo < a.length) sortedSet.add(lo);
          return;
        }
        const pivotVal = a[hi];
        steps.push({
          arr: [...a], pivot: hi, sorted: [...sortedSet],
          msg: `Pivot choisi : <span class="hl-pivot">${pivotVal}</span> (index ${hi}) — partition [${lo}..${hi}].`
        });
        let i = lo - 1;
        for (let j = lo; j < hi; j++) {
          steps.push({
            arr: [...a], comparing: [j, hi], pivot: hi, sorted: [...sortedSet],
            msg: `<span class="hl">${a[j]}</span> vs pivot <span class="hl-pivot">${pivotVal}</span> : ${a[j] <= pivotVal ? "≤ pivot → va à gauche" : "> pivot → reste à droite"}`
          });
          if (a[j] <= pivotVal) {
            i++;
            if (i !== j) {
              steps.push({
                arr: [...a], swapping: [i, j], pivot: hi, sorted: [...sortedSet],
                msg: `<span class="hl-swap">Échange</span> index ${i} (${a[i]}) et ${j} (${a[j]}).`
              });
              [a[i], a[j]] = [a[j], a[i]];
            }
          }
        }
        [a[i + 1], a[hi]] = [a[hi], a[i + 1]];
        const p = i + 1;
        sortedSet.add(p);
        steps.push({
          arr: [...a], sorted: [...sortedSet], pivot: p,
          msg: `Pivot <span class="hl-ok">${a[p]}</span> placé à sa position définitive (index ${p}).`
        });
        qs(lo, p - 1);
        qs(p + 1, hi);
      }

      qs(0, a.length - 1);
      a.forEach((_, i) => sortedSet.add(i));
      steps.push({
        arr: [...a], sorted: [...sortedSet], done: true,
        msg: `<span class="hl-ok">✓ Tri terminé !</span>`
      });
      return steps;
    }
  },

  merge: {
    name: "Tri Fusion (MergeSort)",
    badge: "MergeSort",
    desc: "Divise récursivement la liste en deux moitiés jusqu'aux singletons, puis fusionne les sous-listes triées en une liste ordonnée. Toujours O(n log n), stable, mais nécessite un espace mémoire O(n) supplémentaire.",
    best: "O(n log n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: true,

    generate(arr) {
      const steps = [], a = [...arr];

      function ms(lo, hi) {
        if (lo >= hi) return;
        const mid = Math.floor((lo + hi) / 2);
        steps.push({
          arr: [...a], comparing: [lo, hi], sorted: [],
          msg: `Division : [${a.slice(lo, hi + 1).join(", ")}] → [${a.slice(lo, mid + 1).join(", ")}] | [${a.slice(mid + 1, hi + 1).join(", ")}]`
        });
        ms(lo, mid);
        ms(mid + 1, hi);

        const left = a.slice(lo, mid + 1);
        const right = a.slice(mid + 1, hi + 1);
        let i = 0, j = 0, k = lo;

        while (i < left.length && j < right.length) {
          steps.push({
            arr: [...a], comparing: [lo + i, mid + 1 + j], sorted: [],
            msg: `Fusion : <span class="hl">${left[i]}</span> vs <span class="hl">${right[j]}</span> → on place <span class="hl-ok">${left[i] <= right[j] ? left[i] : right[j]}</span>`
          });
          a[k++] = left[i] <= right[j] ? left[i++] : right[j++];
        }
        while (i < left.length) a[k++] = left[i++];
        while (j < right.length) a[k++] = right[j++];

        steps.push({
          arr: [...a], sorted: Array.from({ length: hi - lo + 1 }, (_, x) => lo + x),
          msg: `Segment [${lo}..${hi}] fusionné et trié : [<span class="hl-ok">${a.slice(lo, hi + 1).join(", ")}</span>]`
        });
      }

      ms(0, a.length - 1);
      steps.push({
        arr: [...a], sorted: a.map((_, i) => i), done: true,
        msg: `<span class="hl-ok">✓ Tri terminé !</span>`
      });
      return steps;
    }
  },

  hybrid: {
    name: "Tri Hybride (TimSort-like)",
    badge: "HybridSort",
    desc: "Combine Insertion Sort (efficace sur les petits segments) et Merge Sort (garanti O(n log n) globalement). C'est la stratégie de Python (timsort) et Java : rapide, stable, et optimal en pratique.",
    best: "O(n)", avg: "O(n log n)", worst: "O(n log n)", space: "O(n)", stable: true,

    generate(arr) {
      const steps = [], a = [...arr];
      const RUN = Math.max(2, Math.floor(arr.length / 3));

      // Phase 1: Insertion Sort on each run
      for (let i = 0; i < a.length; i += RUN) {
        const end = Math.min(i + RUN - 1, a.length - 1);
        steps.push({
          arr: [...a], comparing: [i, end], sorted: [],
          msg: `<span class="hl-pivot">Phase 1 — Insertion Sort</span> sur le segment [${i}..${end}] : [${a.slice(i, end + 1).join(", ")}]`
        });
        for (let j = i + 1; j <= end; j++) {
          const key = a[j];
          let k = j - 1;
          while (k >= i && a[k] > key) {
            a[k + 1] = a[k];
            k--;
            steps.push({
              arr: [...a], swapping: [k + 1, k + 2], sorted: [],
              msg: `Insertion: décalage de <span class="hl-swap">${a[k + 2]}</span> → libère la place pour <span class="hl">${key}</span>.`
            });
          }
          a[k + 1] = key;
        }
        steps.push({
          arr: [...a], sorted: Array.from({ length: end - i + 1 }, (_, x) => i + x),
          msg: `Segment [${i}..${end}] trié par Insertion : [<span class="hl-ok">${a.slice(i, end + 1).join(", ")}</span>]`
        });
      }

      // Phase 2: Merge runs
      for (let size = RUN; size < a.length; size *= 2) {
        for (let lo = 0; lo < a.length; lo += 2 * size) {
          const mid = Math.min(lo + size - 1, a.length - 1);
          const hi  = Math.min(lo + 2 * size - 1, a.length - 1);
          if (mid >= hi) continue;

          steps.push({
            arr: [...a], comparing: [lo, hi], sorted: [],
            msg: `<span class="hl-pivot">Phase 2 — MergeSort</span>: fusion de [${lo}..${mid}] et [${mid + 1}..${hi}]`
          });

          const left = a.slice(lo, mid + 1);
          const right = a.slice(mid + 1, hi + 1);
          let i = 0, j = 0, k = lo;

          while (i < left.length && j < right.length) {
            steps.push({
              arr: [...a], comparing: [lo + i, mid + 1 + j], sorted: [],
              msg: `Merge: <span class="hl">${left[i]}</span> vs <span class="hl">${right[j]}</span> → place <span class="hl-ok">${left[i] <= right[j] ? left[i] : right[j]}</span>`
            });
            a[k++] = left[i] <= right[j] ? left[i++] : right[j++];
          }
          while (i < left.length)  a[k++] = left[i++];
          while (j < right.length) a[k++] = right[j++];

          steps.push({
            arr: [...a], sorted: Array.from({ length: hi - lo + 1 }, (_, x) => lo + x),
            msg: `Fusionné [${lo}..${hi}] : [<span class="hl-ok">${a.slice(lo, hi + 1).join(", ")}</span>]`
          });
        }
      }

      steps.push({
        arr: [...a], sorted: a.map((_, i) => i), done: true,
        msg: `<span class="hl-ok">✓ Tri terminé !</span> HybridSort combine la vitesse de l'Insertion et la garantie du MergeSort.`
      });
      return steps;
    }
  },

  benchmark: {
    name: "Benchmark Comparatif",
    badge: "Benchmark",
    desc: "Compare les performances de tous les algorithmes sur votre liste. Compte le nombre exact de comparaisons et d'échanges effectués par chaque tri pour illustrer les différences de complexité en pratique.",
    best: "—", avg: "—", worst: "—", space: "—", stable: null,
    generate() { return []; }
  }
};

/* ── STATE ──────────────────────────────────────────────── */
let savedList    = [];
let currentAlgo  = null;
let steps        = [];
let currentStep  = 0;
let playing      = false;
let playTimer    = null;
let speed        = 600;

const BENCH_COLORS = ["#EF9F27","#7F77DD","#378ADD","#1D9E75","#E24B4A","#D4537E"];

/* ── DOM HELPERS ────────────────────────────────────────── */
const $  = id => document.getElementById(id);
const cl = (el, ...classes) => el.classList;

function show(id)  { $(id).classList.remove("hidden"); }
function hide(id)  { $(id).classList.add("hidden"); }
function toggle(id, on) { on ? show(id) : hide(id); }

/* ── RANDOMIZE ──────────────────────────────────────────── */
function randomize() {
  const n    = Math.floor(Math.random() * 6) + 5;
  const nums = Array.from({ length: n }, () => Math.floor(Math.random() * 90) + 5);
  $("nums-input").value = nums.join(", ");
}

/* ── SAVE LIST ──────────────────────────────────────────── */
function saveList() {
  const raw    = $("nums-input").value;
  const parsed = raw.split(/[,\s]+/)
                    .map(x => parseInt(x.trim()))
                    .filter(x => !isNaN(x) && x >= 1 && x <= 999);

  if (parsed.length < 2)  return alert("Entrez au moins 2 nombres valides (1–999).");
  if (parsed.length > 16) return alert("Maximum 16 nombres pour une visualisation claire.");

  savedList = parsed;
  $("nums-input").value = parsed.join(", ");
  renderPreview(parsed);

  if (currentAlgo && currentAlgo !== "benchmark") startSort();
  else if (currentAlgo === "benchmark") runBenchmark();
  else showEmpty("Liste enregistrée ✓ — choisissez maintenant un algorithme ci-dessous.");
}

function renderPreview(arr) {
  $("list-preview").innerHTML = arr
    .map(n => `<span class="preview-chip">${n}</span>`)
    .join("");
}

/* ── SELECT ALGORITHM ───────────────────────────────────── */
function selectAlgo(btn) {
  document.querySelectorAll(".algo-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentAlgo = btn.dataset.algo;
  showInfoCard(currentAlgo);

  if (currentAlgo === "benchmark") {
    runBenchmark();
    return;
  }
  if (savedList.length > 0) startSort();
  else showEmpty("Enregistrez d'abord votre liste, puis cliquez sur un algorithme.");
}

/* ── INFO CARD ──────────────────────────────────────────── */
function showInfoCard(algoKey) {
  const info = ALGOS[algoKey];
  show("info-card");
  $("info-badge").textContent  = info.badge;
  $("info-title").textContent  = info.name;
  $("info-desc").textContent   = info.desc;

  if (algoKey === "benchmark") {
    $("complexity-row").innerHTML = `<span class="chip info">Tous les algorithmes</span>`;
    return;
  }

  const cls = t => t.includes("n²") ? "bad" : t.includes("log") ? "good" : "mid";
  $("complexity-row").innerHTML = `
    <span class="chip ${cls(info.best)}">Best: ${info.best}</span>
    <span class="chip ${cls(info.avg)}">Avg: ${info.avg}</span>
    <span class="chip ${cls(info.worst)}">Worst: ${info.worst}</span>
    <span class="chip">Space: ${info.space}</span>
    ${info.stable !== null
      ? `<span class="chip ${info.stable ? "good" : "mid"}">${info.stable ? "Stable" : "Instable"}</span>`
      : ""}
  `;
}

/* ── START SORT ─────────────────────────────────────────── */
function startSort() {
  stopPlay();
  steps        = ALGOS[currentAlgo].generate([...savedList]);
  currentStep  = 0;

  $("benchmark-area").classList.add("hidden");
  $("bubbles").style.display     = "flex";
  $("stage-empty").style.display = "none";
  $("step-log").style.display    = "block";

  show("legend");
  show("controls");
  show("speed-row");
  hide("done-banner");

  renderStep(0);
}

/* ── RENDER STEP ────────────────────────────────────────── */
function renderStep(idx) {
  if (!steps.length) return;
  idx = Math.max(0, Math.min(idx, steps.length - 1));
  currentStep = idx;

  const s         = steps[idx];
  const comparing = new Set(s.comparing || []);
  const swapping  = new Set(s.swapping  || []);
  const sorted    = new Set(s.sorted    || []);
  const pivot     = s.pivot;

  // — Build balls
  const maxVal = Math.max(...s.arr);
  $("bubbles").innerHTML = s.arr.map((val, i) => {
    let cls = "normal";
    if      (swapping.has(i))  cls = "swapping";
    else if (comparing.has(i)) cls = "comparing";
    else if (sorted.has(i))    cls = "sorted";
    else if (pivot === i)      cls = "pivot";

    const barH = Math.round((val / maxVal) * 40);
    const sz   = val < 10 ? 38 : val < 100 ? 44 : 50;
    const fs   = sz < 44 ? 13 : sz < 50 ? 14 : 12;

    return `<div class="ball ${cls}"
               style="width:${sz}px;height:${sz}px;font-size:${fs}px;--bar-h:${barH}px"
               title="Valeur: ${val} | Index: ${i}">
              ${val}
            </div>`;
  }).join("");

  // — Step log
  $("step-log").innerHTML = s.msg || "";

  // — Progress
  const pct = steps.length > 1 ? Math.round((idx / (steps.length - 1)) * 100) : 0;
  $("progress-fill").style.width  = pct + "%";
  $("step-counter").textContent   = `${idx + 1} / ${steps.length}`;

  // — Done
  if (s.done) {
    show("done-banner");
    stopPlay();
    $("play-btn").textContent = "▶ Lecture";
  } else {
    hide("done-banner");
  }
}

/* ── SHOW EMPTY ─────────────────────────────────────────── */
function showEmpty(msg) {
  $("bubbles").style.display     = "none";
  $("stage-empty").style.display = "flex";
  $("stage-empty").innerHTML     = `<div class="empty-icon">◎</div><div>${msg}</div>`;
  $("step-log").style.display    = "none";
  hide("legend");
  hide("controls");
  hide("speed-row");
  hide("done-banner");
}

/* ── CONTROLS ───────────────────────────────────────────── */
function stepForward() {
  if (currentStep < steps.length - 1) renderStep(currentStep + 1);
}

function stepBack() {
  if (currentStep > 0) renderStep(currentStep - 1);
}

function togglePlay() {
  if (playing) {
    stopPlay();
    $("play-btn").textContent = "▶ Lecture";
  } else {
    startPlay();
    $("play-btn").textContent = "⏸ Pause";
  }
}

function startPlay() {
  if (currentStep >= steps.length - 1) renderStep(0);
  playing = true;
  tick();
}

function tick() {
  if (!playing) return;
  if (currentStep >= steps.length - 1) {
    stopPlay();
    $("play-btn").textContent = "▶ Lecture";
    return;
  }
  renderStep(currentStep + 1);
  playTimer = setTimeout(tick, speed);
}

function stopPlay() {
  playing = false;
  clearTimeout(playTimer);
}

function restartSort() {
  stopPlay();
  $("play-btn").textContent = "▶ Lecture";
  renderStep(0);
}

function setSpeed(val) {
  speed = parseInt(val);
  $("speed-val").textContent = val + "ms";
}

/* ── BENCHMARK ──────────────────────────────────────────── */
function runBenchmark() {
  if (savedList.length < 2) {
    showEmpty("Enregistrez d'abord votre liste pour lancer le benchmark.");
    return;
  }
  stopPlay();

  $("bubbles").style.display     = "none";
  $("stage-empty").style.display = "none";
  $("step-log").style.display    = "none";
  hide("legend");
  hide("controls");
  hide("speed-row");
  hide("done-banner");

  const algoKeys = ["insertion", "selection", "bubble", "quick", "merge", "hybrid"];

  const results = algoKeys.map((key, idx) => {
    let comparisons = 0, swaps = 0;
    const arr = [...savedList];
    countSort(arr, key, comparisons, swaps);
    // Use step count as proxy for operations
    const stepsArr = ALGOS[key].generate([...savedList]);
    const cmp   = stepsArr.filter(s => s.comparing).length;
    const swp   = stepsArr.filter(s => s.swapping).length;
    const total = cmp + swp;
    return { key, name: ALGOS[key].name.replace(" (", "<br>("), cmp, swp, total, color: BENCH_COLORS[idx] };
  });

  results.sort((a, b) => a.total - b.total);
  const maxTotal = Math.max(...results.map(r => r.total));

  const rows = results.map((r, i) => {
    const rankCls = i === 0 ? "rank-1" : i === 1 ? "rank-2" : i === 2 ? "rank-3" : "";
    const pct = maxTotal > 0 ? Math.round((r.total / maxTotal) * 100) : 0;
    return `
      <tr>
        <td><span class="bench-rank ${rankCls}">${i + 1}</span></td>
        <td><strong>${ALGOS[r.key].badge}</strong></td>
        <td class="mono">${r.cmp}</td>
        <td class="mono">${r.swp}</td>
        <td class="mono"><strong>${r.total}</strong></td>
        <td class="bench-bar-cell">
          <div class="bench-bar-wrap">
            <div class="bench-bar" style="width:${pct}%;background:${r.color}"></div>
          </div>
        </td>
      </tr>
    `;
  }).join("");

  const benchEl = $("benchmark-area");
  benchEl.className = "benchmark-area";
  benchEl.innerHTML = `
    <div class="bench-title">Résultats — liste de ${savedList.length} éléments : [${savedList.join(", ")}]</div>
    <table class="bench-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Algorithme</th>
          <th>Comparaisons</th>
          <th>Échanges</th>
          <th>Total ops</th>
          <th class="bench-bar-cell">Charge relative</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
}

/* ── INIT ───────────────────────────────────────────────── */
(function init() {
  // Pre-fill preview
  const defaultNums = [42, 7, 19, 3, 55, 11, 28];
  renderPreview(defaultNums);
  showEmpty("Enregistrez une liste et choisissez un algorithme pour commencer.");

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    if (e.target.tagName === "INPUT") return;
    if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); stepForward(); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); stepBack(); }
    if (e.key === "r" || e.key === "R") restartSort();
    if (e.key === "p" || e.key === "P") togglePlay();
  });
})();