let clicks = 0;
document.getElementById("btn").addEventListener("click", () => {
  document.getElementById("out").textContent = `Clicked ${++clicks} time(s)`;
});
