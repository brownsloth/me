const pageName = document.body.dataset.page;
const grid = document.getElementById("page-grid");
const pager = document.getElementById("pager");
const items = (window.PAGES && window.PAGES[pageName]) || [];
const pageSize = pageName === "days" ? 3 : 6;
const nouns = {
  myths: ["myth", "myths"],
  gists: ["gist", "gists"],
  days: ["day", "days"]
}[pageName] || ["item", "items"];

let page = window.Pager.readPage();
let pageState = window.Pager.slice(items, page, pageSize);

function mythCard(item) {
  return (
    "<article class='project-card'>" +
      "<p class='project-kicker'>Myth</p>" +
      "<h2>" + item.title + "</h2>" +
      "<p class='project-blurb'>" + item.telling + "</p>" +
      "<p class='project-latest'><span class='label'>Note</span>" + item.note + "</p>" +
    "</article>"
  );
}

function gistCard(item) {
  return (
    "<a class='project-card' href='" + item.href + "'>" +
      "<p class='project-kicker'>Gist · " + item.updated + "</p>" +
      "<h2>" + item.title + "</h2>" +
      "<p class='project-blurb'>" + item.note + "</p>" +
      "<p class='project-latest'><span class='label'>File</span>" + item.file + "</p>" +
    "</a>"
  );
}

function dayCard(item) {
  return (
    "<article class='project-card'>" +
      "<p class='project-kicker'>" + item.date + "</p>" +
      "<h2>" + item.title + "</h2>" +
      "<p class='project-blurb'>" + item.note + "</p>" +
    "</article>"
  );
}

const renderCard = {
  myths: mythCard,
  gists: gistCard,
  days: dayCard
}[pageName];

function render() {
  pageState = window.Pager.slice(items, page, pageSize);
  page = pageState.page;
  window.Pager.writePage(page);
  grid.innerHTML = pageState.items.map(renderCard).join("");
  window.Pager.render(pager, pageState, items.length === 1 ? nouns[0] : nouns[1]);
}

window.Pager.bind(pager, function () { return pageState; }, function (next) {
  page = next;
  render();
  window.scrollTo(0, 0);
});

render();
