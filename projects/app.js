const grid = document.getElementById("project-grid");
const pager = document.getElementById("pager");
const entries = window.JOURNAL.entries;
const projects = window.JOURNAL.projects;
const pageSize = 6;

let page = window.Pager.readPage();
let pageState = window.Pager.slice(projects, page, pageSize);

function cardsFor(name) {
  return entries.filter(function (entry) { return entry.project === name; });
}

function cardMarkup(project) {
  const cards = cardsFor(project.name);
  const latest = cards[cards.length - 1];
  const href = "/journal/?project=" + encodeURIComponent(project.name);
  return (
    "<a class='project-card' href='" + href + "'>" +
      "<p class='project-kicker'>" + cards.length + (cards.length === 1 ? " card" : " cards") + "</p>" +
      "<h2>" + project.name + "</h2>" +
      "<p class='project-blurb'>" + project.blurb + "</p>" +
      "<p class='tags'>" + project.topics.map(function (topic) { return "<span>" + topic + "</span>"; }).join("") + "</p>" +
      "<p class='project-latest'><span class='label'>Latest</span>" + latest.title + " · " + latest.date + "</p>" +
    "</a>"
  );
}

function render() {
  pageState = window.Pager.slice(projects, page, pageSize);
  page = pageState.page;
  window.Pager.writePage(page);
  grid.innerHTML = pageState.items.map(cardMarkup).join("");
  window.Pager.render(pager, pageState, projects.length === 1 ? "project" : "projects");
}

window.Pager.bind(pager, function () { return pageState; }, function (next) {
  page = next;
  render();
  window.scrollTo(0, 0);
});

render();
