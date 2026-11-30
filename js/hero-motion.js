const showcase = document.getElementById("heroShowcase");
const chips = document.querySelectorAll(".float-chip");

if (showcase && chips.length > 0 && window.matchMedia("(pointer: fine)").matches) {
  showcase.addEventListener("mousemove", (event) => {
    const rect = showcase.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;

    chips.forEach((chip) => {
      const depth = Number(chip.getAttribute("data-depth")) || 12;
      const moveX = (normX * depth).toFixed(1);
      const moveY = (normY * depth).toFixed(1);
      chip.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });
  });

  showcase.addEventListener("mouseleave", () => {
    chips.forEach((chip) => {
      chip.style.transform = "translate3d(0, 0, 0)";
    });
  });
}