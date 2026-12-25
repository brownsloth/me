const grid = document.getElementById("project-grid");
const entries = window.JOURNAL.entries;
const projects = window.JOURNAL.projects;

function cardsFor(name) {
  return entries.filter(function (entry) { return entry.project === name; });
}

grid.innerHTML = projects.map(function (project) {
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
}).join("");
