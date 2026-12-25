const grid = document.getElementById("junk-grid");
const kindRow = document.getElementById("kind-row");
const junkNow = document.getElementById("junk-now");
const pager = document.getElementById("pager");
const items = window.JUNKYARD.items;
const kinds = ["All"].concat(window.JUNKYARD.kinds);
const pageSize = 6;

let kind = "All";
let page = window.Pager.readPage();
let visible = items.slice();
let pageState = window.Pager.slice(visible, page, pageSize);

function chip(label) {
  return (
    "<button type='button' class='chip' data-kind='" + label + "'" +
    (label === kind ? " aria-pressed='true'" : " aria-pressed='false'") + ">" +
    label +
    "</button>"
  );
}

function cardMarkup(item, index) {
  return (
    "<button type='button' class='junk-card' data-index='" + index + "' aria-pressed='false'>" +
      "<span class='junk-inner'>" +
        "<span class='junk-face junk-front'>" +
          "<span class='project-kicker'>" + item.kind + "</span>" +
          "<span class='junk-title'>" + item.title + "</span>" +
          "<span class='project-blurb'>" + item.idea + "</span>" +
          "<span class='tags'>" + item.tags.map(function (tag) { return "<span>" + tag + "</span>"; }).join("") + "</span>" +
          "<span class='project-latest'><span class='label'>Source</span>" + item.source + "</span>" +
        "</span>" +
        "<span class='junk-face junk-back'>" +
          "<span class='project-kicker'>" + item.kind + " · Summary</span>" +
          "<span class='junk-title'>" + item.title + "</span>" +
          "<span class='project-blurb'>" + item.summary + "</span>" +
          "<span class='project-latest'><span class='label'>Useful idea</span>" + item.idea + "</span>" +
        "</span>" +
      "</span>" +
    "</button>"
  );
}

function render() {
  visible = kind === "All" ? items.slice() : items.filter(function (item) { return item.kind === kind; });
  pageState = window.Pager.slice(visible, page, pageSize);
  page = pageState.page;
  window.Pager.writePage(page);
  kindRow.innerHTML = kinds.map(chip).join("");
  junkNow.textContent = (kind === "All" ? "All kinds" : kind) + " · " + visible.length + (visible.length === 1 ? " card" : " cards");
  grid.innerHTML = pageState.items.map(cardMarkup).join("");
  window.Pager.render(pager, pageState, visible.length === 1 ? "card" : "cards");
}

kindRow.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-kind]");
  if (!button) return;
  kind = button.dataset.kind;
  page = 1;
  render();
});

grid.addEventListener("click", function (event) {
  const card = event.target.closest(".junk-card");
  if (!card) return;
  const flipped = card.getAttribute("aria-pressed") === "true";
  card.setAttribute("aria-pressed", flipped ? "false" : "true");
});

window.Pager.bind(pager, function () { return pageState; }, function (next) {
  page = next;
  render();
  window.scrollTo(0, 0);
});

const requestedKind = new URLSearchParams(window.location.search).get("kind");
if (requestedKind && window.JUNKYARD.kinds.indexOf(requestedKind) !== -1) {
  kind = requestedKind;
}
render();
