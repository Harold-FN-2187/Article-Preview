const shareButton = document.getElementById("sharebtn");
const sharePopup = document.getElementById("share-popup");
const shareOptions = document.getElementById("share-options");
const UserInfo = document.getElementById("userInfo");
const closer = document.getElementById("closer");
const oner = document.getElementById("one");

const smartphoneQuery = window.matchMedia("(max-width:600px)");

function handleSmartClick() {
  if (smartphoneQuery.matches) {
    //Mobile View Logic
    console.log("Mobile View");
    oner.classList.add("hidden");
    shareOptions.classList.remove("hidden");
  } else {
    //Desktop View Logic
    console.log("Desktop View");
    sharePopup.classList.toggle("visible");
  }
}

function handleCloser() {
  if (smartphoneQuery.matches) {
    shareOptions.classList.add("hidden");
    oner.classList.remove("hidden");
    console.log("Closer Clicked");
  }
}

if (shareButton) {
  shareButton.addEventListener("click", handleSmartClick);
}

if (closer) {
  closer.addEventListener("click", handleCloser);
}
