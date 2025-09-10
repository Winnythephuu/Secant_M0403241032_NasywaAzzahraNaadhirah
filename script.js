document.querySelectorAll(".icons span").forEach(icon => {
  icon.addEventListener("click", () => {
    icon.classList.add("pop");
    setTimeout(() => icon.classList.remove("pop"), 500);
  });
});
