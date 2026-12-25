const page = document.body.dataset.page;
const grid = document.getElementById("page-grid");
const items = (window.PAGES && window.PAGES[page]) || [];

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

const render = {
  myths: mythCard,
  gists: gistCard,
  days: dayCard
}[page];

grid.innerHTML = items.map(render).join("");
