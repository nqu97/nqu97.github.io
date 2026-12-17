document.documentElement.dataset.theme = localStorage.getItem("sd:theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
