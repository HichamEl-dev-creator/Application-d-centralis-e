export function shortenAddress(address) {
  if (!address) return "Non connecte";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatTimestamp(timestamp) {
  if (!timestamp) return "Indisponible";
  const date = new Date(Number(timestamp) * 1000);
  return date.toLocaleString("fr-FR", {
    dateStyle: "short",
    timeStyle: "medium",
  });
}

export function formatResult(value) {
  if (value === null || value === undefined || value === "") return "Aucun resultat";
  if (Array.isArray(value)) return `[${value.map(formatResult).join(", ")}]`;
  if (typeof value === "object") {
    const numericKeys = Object.keys(value).filter((key) => /^\d+$/.test(key));
    if (numericKeys.length) {
      return `[${numericKeys.map((key) => formatResult(value[key])).join(", ")}]`;
    }
    return JSON.stringify(value, null, 2);
  }
  if (typeof value === "boolean") return value ? "true" : "false";
  return String(value);
}

export function txStatusLabel(status) {
  if (status === true || status === "0x1") return "Confirmee";
  if (status === false || status === "0x0") return "Rejetee";
  return "Enregistree";
}
