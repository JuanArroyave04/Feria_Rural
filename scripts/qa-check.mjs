import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const requiredFiles = [
  "README.md",
  "package.json",
  "db.json",
  "index.html",
  "src/js/app.js",
  "src/js/api.js",
  "src/js/validation.js",
  "src/js/ui.js",
  "src/css/styles.css",
  "docs/registro-bugs.md",
  "docs/plan-mejora.md",
  "docs/co-evaluacion-pares.md",
  "docs/comparacion-antes-despues.md",
  "docs/checklist-qa.md",
  "docs/informe-final.md",
  "docs/mapa-conceptual.md",
  "docs/rubrica.md"
];

let score = 0;
let total = 0;
const issues = [];

function check(condition, okMessage, issueMessage) {
  total += 1;
  if (condition) {
    score += 1;
    console.log(`OK  ${okMessage}`);
  } else {
    issues.push(issueMessage);
    console.log(`REV ${issueMessage}`);
  }
}

for (const file of requiredFiles) {
  check(existsSync(resolve(root, file)), `Existe ${file}`, `Falta el archivo ${file}`);
}

const index = read("index.html");
const validation = read("src/js/validation.js");
const app = read("src/js/app.js");
const css = read("src/css/styles.css");
const ui = read("src/js/ui.js");
const db = read("db.json");

check(index.includes("alt="), "El HTML usa atributos alt en imagenes", "Revisa las imagenes: deben tener atributo alt descriptivo.");
check(index.includes("<main"), "El HTML contiene etiqueta main", "Agrega o conserva una estructura semantica con main.");
check(index.includes("<section"), "El HTML contiene secciones semanticas", "Usa section para organizar bloques de contenido.");
check(index.includes('for="telefono"'), "Telefono tiene label asociado", "El campo telefono debe tener label asociado con for=\"telefono\".");
check(index.includes('aria-live="polite"'), "El proyecto comunica estados con aria-live", "Agrega una zona aria-live para avisos de estado.");
check(/onlyNumbers\.length\s*!==\s*10/.test(validation), "Telefono exige exactamente 10 digitos", "Ajusta telefono para exigir exactamente 10 digitos.");
check(/PHONE_PATTERN/.test(validation), "Telefono usa patron colombiano", "Agrega expresion regular para validar telefono colombiano.");
check(/EMAIL_PATTERN/.test(validation), "Correo usa expresion regular", "Agrega validacion formal de correo.");
check(/repeatedEmail/.test(validation) && /repeatedPhone/.test(validation), "El sistema evita duplicados", "Agrega control de duplicados por correo y celular.");
check(/comentario.*length|length.*comentario/s.test(validation), "Comentario tiene criterio de longitud", "Agrega validacion de longitud minima para comentario.");
check(/await\s+loadVisitors\(\)/.test(app), "La tabla se recarga despues de cambios", "Asegura que la tabla se actualice despues de guardar o eliminar.");
check(/updateVisitor/.test(app), "Existe flujo de edicion", "Agrega edicion de registros.");
check(/exportCsv/.test(app) && /exportJson/.test(app), "Existe exportacion CSV y JSON", "Agrega exportacion de datos.");
check(/outline\s*:\s*none/.test(css) === false, "El foco de teclado no fue eliminado", "No elimines outline sin reemplazarlo por foco visible.");
check(/focus-visible/.test(css), "El CSS define foco visible", "Agrega estilos focus-visible accesibles.");
check(/@media/.test(css), "El CSS incluye media query responsive", "Agrega media queries para mejorar vista movil.");
check(/visitantes/.test(db) && /bugs/.test(db), "db.json contiene visitantes y bugs", "Verifica estructura de db.json.");
check(/escapeHtml/.test(ui), "La UI escapa HTML en la tabla", "Escapa datos antes de insertarlos en la tabla.");

console.log("\nResultado de revision local:");
console.log(`${score}/${total} puntos de chequeo cumplidos.`);

if (issues.length) {
  console.log("\nPendientes sugeridos:");
  issues.forEach((issue, index) => console.log(`${index + 1}. ${issue}`));
  process.exitCode = 1;
} else {
  console.log("\nExcelente. No se detectaron pendientes automaticos basicos. Revisa tambien capturas y documentos.");
}

function read(file) {
  const path = resolve(root, file);
  return existsSync(path) ? readFileSync(path, "utf8") : "";
}
