import { ArrowLeft, BadgeCheck, Boxes } from "lucide-react";
import { Link } from "react-router-dom";
import BlockchainPanel from "./BlockchainPanel.jsx";
import TransactionPanel from "./TransactionPanel.jsx";

export default function ExerciseShell({ children, exercise }) {
  return (
    <main className={`app-shell accent-${exercise.accent}`}>
      <header className="topbar">
        <Link className="back-link" to="/">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Sommaire</span>
        </Link>
        <div className="brand-mark">
          <Boxes size={20} aria-hidden="true" />
          <span>PFM - TP3</span>
        </div>
      </header>

      <section className="exercise-hero">
        <div>
          <span className="eyebrow">Exercice {exercise.id} - {exercise.contract}</span>
          <h1>{exercise.title}</h1>
          <p>{exercise.summary}</p>
        </div>
        <div className="contract-badge">
          <BadgeCheck size={18} aria-hidden="true" />
          <span>{exercise.tag}</span>
        </div>
      </section>

      <section className="workspace-grid">
        <div className="operation-panel">{children}</div>
      </section>

      <footer className="inspector-footer">
        <BlockchainPanel contractName={exercise.contract} />
        <TransactionPanel />
      </footer>
    </main>
  );
}
