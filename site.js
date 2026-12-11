// ===== Edit your details here. They update on every page. =====
const SITE = {
  name: "Tom Baker",
  role: "Undergraduate Mathematics Student at the University of Warwick",
  email: "tom.w.baker@warwick.ac.uk",
  photo: "profile.jpg", // name of your photo file, or "" for no photo
  pages: [["research","Research"],["cv","CV"],["interests","Interests"],["notes","Notes"],["tutoring","Tutoring"]]
};
// ==============================================================

const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

document.addEventListener("DOMContentLoaded", () => {
  const cur = location.pathname.split("/").pop().replace(/\.html$/, "");
  const side = document.querySelector(".side");
  if (side) {
    const nav = SITE.pages.map(([k, v]) =>
      `<a href="${k}.html"${k === cur ? ' aria-current="page"' : ""}>${v}</a>`).join("");
    side.innerHTML = `${SITE.photo ? `<img class="photo" src="${SITE.photo}" alt="Photo of ${SITE.name}" onerror="this.remove()">` : ""}
      <a class="name" href="index.html">${SITE.name}</a>
      <p class="role">${SITE.role}</p>
      <nav aria-label="Main">${nav}</nav>
      <p class="contact"><a href="mailto:${SITE.email}">${SITE.email}</a></p>
      <button type="button" class="theme" id="theme"></button>`;
    const btn = document.getElementById("theme");
    const label = () => { btn.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode"; };
    label();
    btn.addEventListener("click", () => {
      const t = root.dataset.theme === "dark" ? "light" : "dark";
      root.dataset.theme = t;
      try { localStorage.setItem("theme", t); } catch (e) {}
      label();
    });
  }

  // LaTeX: only loads on pages that contain maths
  const text = document.body.textContent;
  if (text.includes("$") || text.includes("\\(") || text.includes("\\[")) {
    const K = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = K + "katex.min.css"; document.head.appendChild(css);
    const load = src => new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s);
    });
    load(K + "katex.min.js").then(() => load(K + "contrib/auto-render.min.js")).then(() =>
      renderMathInElement(document.body, { delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false }
      ]})).catch(() => {});
  }
});

.figures{display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin:1.5rem 0}
.figures figure{margin:0}
.figures img{display:block;width:100%;height:auto;border-radius:8px;border:1px solid var(--line)}
.figures figcaption{margin-top:.5rem;color:var(--muted);font-size:.9rem;line-height:1.4}
@media (max-width:560px){.figures{grid-template-columns:1fr}}
