window.Pager = {
  readPage: function () {
    const raw = Number(new URLSearchParams(window.location.search).get("page") || "1");
    return Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 1;
  },

  writePage: function (page) {
    const url = new URL(window.location.href);
    if (page <= 1) url.searchParams.delete("page");
    else url.searchParams.set("page", String(page));
    window.history.replaceState({}, "", url);
  },

  slice: function (items, page, size) {
    const total = items.length;
    const pages = Math.max(1, Math.ceil(total / size) || 1);
    const current = Math.min(Math.max(page, 1), pages);
    const startIndex = (current - 1) * size;
    const pageItems = items.slice(startIndex, startIndex + size);
    return {
      page: current,
      pages: pages,
      size: size,
      total: total,
      items: pageItems,
      start: total ? startIndex + 1 : 0,
      end: startIndex + pageItems.length
    };
  },

  render: function (nav, state, noun) {
    if (!nav) return;
    if (state.pages <= 1) {
      nav.hidden = true;
      nav.innerHTML = "";
      return;
    }

    const label = noun || "items";
    const buttons = [];
    buttons.push(
      "<button type='button' data-page='prev'" +
        (state.page === 1 ? " disabled" : "") +
        ">Previous</button>"
    );
    for (let i = 1; i <= state.pages; i += 1) {
      buttons.push(
        "<button type='button' data-page='" + i + "'" +
          (i === state.page ? " aria-current='page'" : "") +
          ">" + i + "</button>"
      );
    }
    buttons.push(
      "<button type='button' data-page='next'" +
        (state.page === state.pages ? " disabled" : "") +
        ">Next</button>"
    );

    nav.hidden = false;
    nav.innerHTML =
      "<p class='pager-status'>" +
        state.start + "–" + state.end + " of " + state.total + " " + label +
      "</p>" +
      "<div class='pager-controls'>" + buttons.join("") + "</div>";
  },

  bind: function (nav, getState, setPage) {
    if (!nav) return;
    nav.addEventListener("click", function (event) {
      const button = event.target.closest("button[data-page]");
      if (!button || button.disabled) return;
      const state = getState();
      const value = button.dataset.page;
      let next = state.page;
      if (value === "prev") next = state.page - 1;
      else if (value === "next") next = state.page + 1;
      else next = Number(value);
      if (!Number.isFinite(next) || next === state.page) return;
      setPage(next);
    });
  }
};
