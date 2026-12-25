const log = document.getElementById("routine-log");
const statusRow = document.getElementById("status-row");
const routineNow = document.getElementById("routine-now");
const days = window.PAGES.routine;
const statuses = ["All", "Successful", "Unsuccessful"];

let status = "All";

function itemsOf(day) {
  return day.morning.concat(day.midday, day.night);
}

function dayStatus(day) {
  return itemsOf(day).every(function (entry) { return entry.done; }) ? "Successful" : "Unsuccessful";
}

function chip(label) {
  return (
    "<button type='button' class='chip' data-status='" + label + "'" +
    (label === status ? " aria-pressed='true'" : " aria-pressed='false'") + ">" +
    label +
    "</button>"
  );
}

function checklist(title, items) {
  return (
    "<section class='routine-block'>" +
      "<h3>" + title + "</h3>" +
      "<ul>" +
        items.map(function (entry) {
          return (
            "<li class='" + (entry.done ? "done" : "missed") + "'>" +
              "<span class='mark-check'>" + (entry.done ? "Done" : "Missed") + "</span>" +
              entry.item +
            "</li>"
          );
        }).join("") +
      "</ul>" +
    "</section>"
  );
}

function cardMarkup(day) {
  const result = dayStatus(day);
  const done = itemsOf(day).filter(function (entry) { return entry.done; }).length;
  const total = itemsOf(day).length;
  return (
    "<article class='routine-card' data-status='" + result + "'>" +
      "<header class='routine-head'>" +
        "<p class='project-kicker'>" + day.date + "</p>" +
        "<p class='routine-status " + result.toLowerCase() + "'>" + result + "</p>" +
      "</header>" +
      "<p class='routine-count'>" + done + " of " + total + " checks done</p>" +
      "<div class='routine-cols'>" +
        checklist("Morning", day.morning) +
        checklist("Midday", day.midday) +
        checklist("Night", day.night) +
      "</div>" +
    "</article>"
  );
}

function render() {
  const visible = days.filter(function (day) {
    return status === "All" || dayStatus(day) === status;
  });
  statusRow.innerHTML = statuses.map(chip).join("");
  routineNow.textContent = (status === "All" ? "All days" : status) + " · " + visible.length + (visible.length === 1 ? " day" : " days");
  log.innerHTML = visible.map(cardMarkup).join("");
}

statusRow.addEventListener("click", function (event) {
  const button = event.target.closest("button[data-status]");
  if (!button) return;
  status = button.dataset.status;
  render();
});

render();
