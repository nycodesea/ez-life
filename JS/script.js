window.addEventListener("DOMContentLoaded", () => {
  const preview = document.getElementById("image-preview");

  // Set initial image
  preview.src = "image/EZPlants1.png";

  document.querySelectorAll(".hover-text").forEach((link) => {
    link.addEventListener("mouseenter", () => {
      preview.src = link.dataset.img;
    });
  });
});
