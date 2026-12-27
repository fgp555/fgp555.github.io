(() => {
  const controls = document.getElementById("catalog-controls");
  const search = document.getElementById("catalog-search");
  const count = document.getElementById("catalog-count");
  const empty = document.getElementById("catalog-empty");
  const buttons = [...controls.querySelectorAll("[data-filter]")];
  const sections = [...document.querySelectorAll("[data-catalog-section]")];
  let activeFilter = "all";

  const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().trim();

  function update() {
    const query = normalize(search.value);
    let visibleCount = 0;

    for (const section of sections) {
      let sectionCount = 0;
      for (const card of section.querySelectorAll(".app-card")) {
        const matchesCategory = activeFilter === "all" || section.id === activeFilter;
        const matchesSearch = normalize(card.textContent).includes(query);
        card.hidden = !matchesCategory || !matchesSearch;
        if (!card.hidden) sectionCount++;
      }
      section.hidden = sectionCount === 0;
      visibleCount += sectionCount;
    }

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === activeFilter));
    }
    count.textContent = visibleCount === 1 ? "1 aplicación" : `${visibleCount} aplicaciones`;
    empty.hidden = visibleCount !== 0;
  }

  search.addEventListener("input", update);
  for (const button of buttons) {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      update();
    });
  }
  document.getElementById("catalog-clear").addEventListener("click", () => {
    search.value = "";
    activeFilter = "all";
    update();
    search.focus();
  });
  window.addEventListener("hashchange", () => {
    if (sections.some(section => section.id === location.hash.slice(1))) {
      search.value = "";
      activeFilter = "all";
      update();
    }
  });

  controls.hidden = false;
  update();
})();
