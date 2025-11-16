document.addEventListener("DOMContentLoaded", () => {
  console.log("loaded");

  const hearts = document.querySelectorAll(".heart");

  hearts.forEach((element) => {
    element.addEventListener("click", () => {
      if (element.classList.contains("red")) {
        element.classList.remove("red");
      } else {
        element.classList.add("red");
      }
    });
  });
});
