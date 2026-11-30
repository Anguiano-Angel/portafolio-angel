const viewTabs = document.querySelectorAll(".view-tab");
const portfolioPanels = document.querySelectorAll(".portfolio-panel");

viewTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetView = tab.getAttribute("data-view");

    viewTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    portfolioPanels.forEach((panel) => {
      const isTarget = panel.id === `panel-${targetView}`;
      panel.classList.toggle("active", isTarget);
      if (isTarget) {
        panel.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      }
    });
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");

    projectCards.forEach((card) => {
      const categories = card.getAttribute("data-category") || "";
      if (filter === "all" || categories.includes(filter)) {
        card.classList.remove("hide");
        setTimeout(() => card.classList.add("visible"), 40);
      } else {
        card.classList.add("hide");
      }
    });
  });
});