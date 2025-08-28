document.addEventListener("DOMContentLoaded", (event) => {
  //   const isMobile = window.matchMedia("(max-width: 600px)");
  const toShare = document.getElementById("sharebtn");
  const div = document.getElementById("one");
  const newDiv = document.getElementById("two");

  toShare.addEventListener("click", () => {
    console.log("Clicked");

    div.replaceWith(newDiv);
  });

  //   function handleMobileChange(e) {
  //     if (e.matches) {
  //       console.log("Mobile view detected!");
  //     } else {
  //       console.log("Desktop view detected!");
  //     }
  //   }

  //   function shareClick() {
  //     console.log("Button Clicked ");
  //   }

  //   handleMobileChange(isMobile);
});
