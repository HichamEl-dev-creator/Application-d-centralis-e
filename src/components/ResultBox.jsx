import { CheckCircle2, Terminal, XCircle } from "lucide-react";
import { formatResult } from "../lib/formatters.js";

export default function ResultBox({ error, result }) {
  const hasError = Boolean(error);
  const Icon = hasError ? XCircle : result ? CheckCircle2 : Terminal;

  return (
    <section className={`result-box ${hasError ? "error" : ""}`}>
      <div className="result-title">
        <Icon size={18} aria-hidden="true" />
        <span>{hasError ? "Erreur" : result?.label || "Resultat"}</span>
      </div>
      <pre>{hasError ? error : formatResult(result?.value)}</pre>
    </section>
  );
}
