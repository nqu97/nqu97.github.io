document.documentElement.dataset.theme = localStorage.getItem("kit-theme") || localStorage.getItem("hub:theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
