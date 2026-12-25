const entries = window.JOURNAL.entries;

const deck = document.getElementById("deck");
const hint = document.getElementById("deck-hint");
const dayList = document.getElementById("day-list");
const projectRow = document.getElementById("project-row");
const topicRow = document.getElementById("topic-row");
const railHead = document.getElementById("rail-head");
const groupNow = document.getElementById("group-now");

let project = "All";
let topic = "All";
let index = 0;
let flipped = false;
let dragStartX = 0;
let dragging = false;
let visible = entries.slice();

function unique(list) {
  return Array.from(new Set(list));
}

function projects() {
  return ["All"].concat(unique(entries.map(function (entry) { return entry.project; })));
}

function topicsForProject() {
  const pool = project === "All" ? entries : entries.filter(function (entry) { return entry.project === project; });
  return ["All"].concat(unique(pool.flatMap(function (entry) { return entry.topics; })));
}

function applyFilter() {
  visible = entries.filter(function (entry) {
    const projectOk = project === "All" || entry.project === project;
    const topicOk = topic === "All" || entry.topics.indexOf(topic) !== -1;
    return projectOk && topicOk;
  });
  index = 0;
  flipped = false;
  renderChips();
  renderDeck();
}

function chip(label, current, kind) {
  return (
    "<button type='button' class='chip' data-kind='" + kind + "' data-value='" + label + "'" +
    (label === current ? " aria-pressed='true'" : " aria-pressed='false'") + ">" +
    label +
    "</button>"
  );
}

function renderChips() {
  projectRow.innerHTML = projects().map(function (label) { return chip(label, project, "project"); }).join("");
  topicRow.innerHTML = topicsForProject().map(function (label) { return chip(label, topic, "topic"); }).join("");
}

function tagMarkup(entry) {
  return (
    "<p class='tags'><span>" + entry.project + "</span>" +
    entry.topics.map(function (item) { return "<span>" + item + "</span>"; }).join("") +
    "</p>"
  );
}

function cardMarkup(entry) {
  return (
    '<article class="card" aria-label="' + entry.project + ", " + entry.title + '">' +
      '<div class="face front">' +
        '<div class="meta"><span class="day">' + entry.day + "</span><span>" + entry.date + "</span></div>" +
        tagMarkup(entry) +
        "<h2>" + entry.title + "</h2>" +
        '<p class="claim">' + entry.claim + "</p>" +
        '<p class="status"><span class="label">Verdict</span>' + entry.verdict + "</p>" +
      "</div>" +
      '<div class="face back">' +
        '<div class="meta"><span class="day">' + entry.day + "</span><span>Notebook</span></div>" +
        tagMarkup(entry) +
        '<p class="block"><span class="label">Read or ran</span>' + entry.read + "</p>" +
        '<p class="block"><span class="label">Result</span>' + entry.result + "</p>" +
        '<p class="block"><span class="label">Next</span>' + entry.next + "</p>" +
      "</div>" +
    "</article>"
  );
}

function renderRail() {
  const group = project === "All" && topic === "All"
    ? "All cards"
    : [project === "All" ? null : project, topic === "All" ? null : topic].filter(Boolean).join(" · ");
  railHead.textContent = group;
  groupNow.textContent = group + " · " + visible.length + (visible.length === 1 ? " card" : " cards");
  dayList.innerHTML = visible.map(function (entry, i) {
    return (
      "<li><button type='button' data-index='" + i + "'" +
      (i === index ? " aria-current='true'" : "") + ">" +
      "<span class='day-id'>" + entry.project + " · " + entry.date + "</span>" +
      "<span class='day-title'>" + entry.title + "</span>" +
      "</button></li>"
    );
  }).join("");
}

function placeCards() {
  Array.from(deck.children).forEach(function (card, i) {
    const offset = i - index;
    const abs = Math.abs(offset);
    if (offset < 0) {
      card.style.opacity = "0";
      card.style.pointerEvents = "none";
      card.style.transform = "translate3d(-70px, 36px, -120px) rotateZ(-14deg)";
      card.style.zIndex = "1";
      return;
    }
    card.style.opacity = abs > 4 ? "0" : "1";
    card.style.pointerEvents = offset === 0 ? "auto" : "none";
    card.style.zIndex = String(20 - abs);
    const flip = i === index && flipped ? " rotateY(180deg)" : "";
    card.style.transform =
      "translate3d(" + offset * 20 + "px, " + offset * 8 + "px, " + (-offset * 64) + "px) rotateZ(" + (offset * 3.8) + "deg)" + flip;
  });
  hint.textContent = visible.length
    ? "Card " + (index + 1) + " of " + visible.length + " in this group. Drag the top card, or use the buttons."
    : "No cards in this group. Choose another project or topic.";
  renderRail();
}

function renderDeck() {
  deck.innerHTML = visible.map(cardMarkup).join("");
  placeCards();
}

function go(nextIndex) {
  if (!visible.length) return;
  index = Math.max(0, Math.min(visible.length - 1, nextIndex));
  flipped = false;
  placeCards();
}

projectRow.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-kind='project']");
  if (!button) return;
  project = button.dataset.value;
  topic = "All";
  applyFilter();
});

topicRow.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-kind='topic']");
  if (!button) return;
  topic = button.dataset.value;
  applyFilter();
});

document.getElementById("prev-day").addEventListener("click", function () { go(index - 1); });
document.getElementById("next-day").addEventListener("click", function () { go(index + 1); });
document.getElementById("flip-card").addEventListener("click", function () {
  flipped = !flipped;
  placeCards();
});

dayList.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  go(Number(button.dataset.index));
});

deck.addEventListener("pointerdown", function (event) {
  if (!event.target.closest(".card")) return;
  dragging = true;
  dragStartX = event.clientX;
});

window.addEventListener("pointerup", function (event) {
  if (!dragging) return;
  dragging = false;
  const dx = event.clientX - dragStartX;
  if (Math.abs(dx) < 12) {
    flipped = !flipped;
    placeCards();
    return;
  }
  if (dx < -40) go(index + 1);
  if (dx > 40) go(index - 1);
});

window.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") go(index + 1);
  if (event.key === "ArrowLeft") go(index - 1);
  if (event.key === " " || event.key === "Enter") {
    event.preventDefault();
    flipped = !flipped;
    placeCards();
  }
});

const requestedProject = new URLSearchParams(window.location.search).get("project");
if (requestedProject && entries.some(function (entry) { return entry.project === requestedProject; })) {
  project = requestedProject;
}
applyFilter();
