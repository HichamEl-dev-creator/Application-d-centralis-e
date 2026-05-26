const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const source = path.join(root, "build", "contracts");
const target = path.join(root, "public", "contracts");

const contracts = [
  "Addition",
  "CryptoConverter",
  "GestionChaines",
  "Positif",
  "Parite",
  "TableauSomme",
  "Rectangle",
  "Payment",
];

if (!fs.existsSync(source)) {
  console.warn("Aucun artefact trouve. Lancez d'abord npm run compile.");
  process.exit(0);
}

fs.mkdirSync(target, { recursive: true });

for (const name of contracts) {
  const from = path.join(source, `${name}.json`);
  const to = path.join(target, `${name}.json`);

  if (fs.existsSync(from)) {
    fs.copyFileSync(from, to);
    console.log(`Copie ${name}.json`);
  }
}
