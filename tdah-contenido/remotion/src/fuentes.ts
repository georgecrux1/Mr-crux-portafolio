import { staticFile } from "remotion";

const css = `
@font-face{font-family:Archivo;src:url(${staticFile("fonts/archivo-black-latin-400-normal.woff2")})}
@font-face{font-family:Inter;font-weight:700;src:url(${staticFile("fonts/inter-latin-700-normal.woff2")})}
@font-face{font-family:Bebas;src:url(${staticFile("fonts/bebas-neue-latin-400-normal.woff2")})}
`;
if (typeof document !== "undefined" && !document.getElementById("fuentes")) {
  const s = document.createElement("style");
  s.id = "fuentes";
  s.textContent = css;
  document.head.appendChild(s);
}
