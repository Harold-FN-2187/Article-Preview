const opener = document.getElementById("open-share");
const closer = document.getElementById("close-share");
const popup = document.querySelector(".card-share");
const arrow = document.querySelector(".card-arrow");

function openShare() {
  popup.classList.add("active");
  arrow.classList.add("active");
}

function closeShare() {
  popup.classList.remove("active");
  arrow.classList.remove("active");
}

opener.addEventListener("click", (e) => {
  e.preventDefault();
  popup.classList.contains("active") ? closeShare() : openShare();
});

closer.addEventListener("click", (e) => {
  e.preventDefault();
  closeShare();
});
