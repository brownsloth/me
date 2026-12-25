const catalog = document.body.dataset.catalog;
const grid = document.getElementById("media-grid");
const items = window.CATALOG[catalog] || [];
const kindLabel = {
  books: "Book",
  movies: "Film",
  shows: "Show"
}[catalog] || "Item";

grid.innerHTML = items.map(function (item) {
  return (
    "<article class='media-card'>" +
      "<p class='media-poster'>" + kindLabel + " · " + item.year + "</p>" +
      "<div class='media-body'>" +
        "<h2>" + item.title + "</h2>" +
        "<p class='project-blurb'>" + item.note + "</p>" +
        "<p class='project-latest'><span class='label'>" + (catalog === "books" ? "Author" : catalog === "movies" ? "Director" : "Series") + "</span>" + item.by + "</p>" +
      "</div>" +
    "</article>"
  );
}).join("");
