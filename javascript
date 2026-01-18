async function load(folder, elementId) {
  const res = await fetch(
    "https://api.github.com/repos/nicoleevandramayo-coder/21st-century-blog/contents/content/" + folder
  );
  const data = await res.json();
  const el = document.getElementById(elementId);

  data.forEach(file => {
    if (!file.name.endsWith(".md")) return;
    const div = document.createElement("div");
    div.innerHTML = file.name.replace(".md", "");
    el.appendChild(div);
  });
}

if (document.getElementById("team")) load("team", "team");
if (document.getElementById("works")) load("works", "works");