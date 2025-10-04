document.addEventListener("DOMContentLoaded", () => {
  const shareButton = document.getElementById("sharebtn");
  const sharePopup = document.getElementById("share-popup");
  const shareWrapper = document.querySelector(".share-wrapper");

  shareButton.addEventListener("click", () => {
    console.log("clicked");

    sharePopup.classList.toggle("visible");
  });

  document.addEventListener("click", (event) => {
    const isClickOutside = !shareWrapper.contains(event.target);

    if (isClickOutside && sharePopup.classList.contains("visible")) {
      sharePopup.classList.remove("visible");
    }
  });
});

// share-wrapper, share-popup, sharebtn
