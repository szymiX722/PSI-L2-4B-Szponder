const toggle = document.createElement("button");
toggle.textContent = "☀️";
toggle.style.position = "fixed";
toggle.style.bottom = "20px";
toggle.style.right = "20px";
toggle.style.padding = "10px 15px";
toggle.style.borderRadius = "10px";
toggle.style.border = "none";
toggle.style.cursor = "pointer";
toggle.style.background = "var(--card-bg)";
toggle.style.color = "var(--text-main)";
toggle.style.fontSize = "1.2rem";
toggle.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";

document.body.appendChild(toggle);

let light = false;

toggle.addEventListener("click", () => {
    light = !light;

    if (light) {
        document.documentElement.style.setProperty("--bg-color", "#F4F4F4");
        document.documentElement.style.setProperty("--card-bg", "#ffffff");
        document.documentElement.style.setProperty("--text-main", "#222");
        document.documentElement.style.setProperty("--text-muted", "#555");
        toggle.textContent = "🌙";
    } else {
        document.documentElement.style.setProperty("--bg-color", "#1B211A");
        document.documentElement.style.setProperty("--card-bg", "#222b21");
        document.documentElement.style.setProperty("--text-main", "#EBD5AB");
        document.documentElement.style.setProperty("--text-muted", "#e9d5b0");
        toggle.textContent = "☀️";
    }
});