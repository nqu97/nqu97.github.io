document.documentElement.dataset.theme = localStorage.getItem("ap:theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
