document.addEventListener("DOMContentLoaded", () => {
  const span = document.getElementById("year");
  if (span) {
    span.textContent = new Date().getFullYear();
  }
});
