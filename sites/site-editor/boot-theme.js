document.documentElement.dataset.theme = localStorage.getItem("se:ui") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
