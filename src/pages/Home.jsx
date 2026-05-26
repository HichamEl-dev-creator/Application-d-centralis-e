import {
  Binary,
  Blocks,
  Calculator,
  CreditCard,
  LayoutDashboard,
  ListPlus,
  Move3D,
  PenLine,
  ShieldCheck,
  SplitSquareHorizontal,
  Wallet,
} from "lucide-react";
import { Link } from "react-router-dom";
import ActionButton from "../components/ActionButton.jsx";
import BlockchainPanel from "../components/BlockchainPanel.jsx";
import TransactionPanel from "../components/TransactionPanel.jsx";
import { exercises } from "../data/exercises.js";
import { useDapp } from "../lib/useDapp.js";

const icons = {
  "1": Calculator,
  "2": SplitSquareHorizontal,
  "3": PenLine,
  "4": ShieldCheck,
  "5": Binary,
  "6": ListPlus,
  "7": Move3D,
  "8": CreditCard,
};

export default function Home() {
  const { account, connectWallet, status } = useDapp();

  return (
    <main className="app-shell home-shell">
      <header className="topbar">
        <div className="brand-mark">
          <Blocks size={22} aria-hidden="true" />
          <span>PFM - dApp TP3</span>
        </div>
        <ActionButton icon={Wallet} variant={account ? "secondary" : "primary"} onClick={connectWallet}>
          {account ? "Compte connecte" : "Connecter"}
        </ActionButton>
      </header>

      <section className="dashboard-head">
        <div>
          <span className="eyebrow">Solidity - Truffle - ReactJS - Web3.js</span>
          <h1>Sommaire interactif des 8 exercices</h1>
          <p>
            Chaque atelier expose le contrat deploye, ses appels de lecture, ses transactions et le retour du reseau local.
          </p>
        </div>
        <div className="status-panel">
          <LayoutDashboard size={20} aria-hidden="true" />
          <span>{status}</span>
        </div>
      </section>

      <section className="home-grid">
        <div className="exercise-grid">
          {exercises.map((exercise) => {
            const Icon = icons[exercise.id];

            return (
              <Link
                className={`exercise-card accent-${exercise.accent}`}
                key={exercise.id}
                to={`/exercice/${exercise.id}`}
              >
                <div className="exercise-card-icon">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <div>
                  <span>Exercice {exercise.id} - {exercise.tag}</span>
                  <h2>{exercise.title}</h2>
                  <p>{exercise.summary}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <footer className="inspector-footer">
        <BlockchainPanel />
        <TransactionPanel />
      </footer>
    </main>
  );
}
