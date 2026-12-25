const catalog = document.body.dataset.catalog;
const grid = document.getElementById("media-grid");
const pager = document.getElementById("pager");
const items = window.CATALOG[catalog] || [];
const pageSize = 6;
const kindLabel = {
  books: "Book",
  movies: "Film",
  shows: "Show"
}[catalog] || "Item";
const nouns = {
  books: ["book", "books"],
  movies: ["film", "films"],
  shows: ["show", "shows"]
}[catalog] || ["item", "items"];

let page = window.Pager.readPage();
let pageState = window.Pager.slice(items, page, pageSize);

function cardMarkup(item) {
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
}

function render() {
  pageState = window.Pager.slice(items, page, pageSize);
  page = pageState.page;
  window.Pager.writePage(page);
  grid.innerHTML = pageState.items.map(cardMarkup).join("");
  window.Pager.render(pager, pageState, items.length === 1 ? nouns[0] : nouns[1]);
}

window.Pager.bind(pager, function () { return pageState; }, function (next) {
  page = next;
  render();
  window.scrollTo(0, 0);
});

render();
