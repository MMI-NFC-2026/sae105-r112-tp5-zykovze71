// *** LIGHTBOX ***

const lightBox = document.querySelector("#lightbox");
const lightBoxImage = document.querySelector("#lightbox img");

lightBox?.addEventListener("click", () => lightBox.close());

document.body.addEventListener("click", (evt) => {
  if (!evt.target.matches("[data-full-img]")) return;

  lightBoxImage.src = evt.target.dataset.fullImg;
  lightBoxImage.alt = evt.target.alt;
  lightBox.showModal();
});