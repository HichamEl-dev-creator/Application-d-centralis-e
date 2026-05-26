import {
  ArrowDownUp,
  Binary,
  Check,
  Combine,
  CreditCard,
  ListPlus,
  Move,
  Plus,
  RefreshCw,
  Search,
  Send,
  Sigma,
  Type,
} from "lucide-react";
import { useState } from "react";
import ActionButton from "../components/ActionButton.jsx";
import Field from "../components/Field.jsx";
import ResultBox from "../components/ResultBox.jsx";
import { useDapp } from "../lib/useDapp.js";

function useRunner(contractName) {
  const dapp = useDapp();
  const [busy, setBusy] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  async function runCall(label, method, args = []) {
    setBusy(label);
    setError("");
    try {
      const value = await dapp.call(contractName, method, args);
      setResult({ label, value });
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setBusy("");
    }
  }

  async function runTx(label, method, args = [], options = {}) {
    setBusy(label);
    setError("");
    try {
      const receipt = await dapp.send(contractName, method, args, options);
      setResult({ label, value: `Transaction confirmee: ${receipt.transactionHash}` });
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setBusy("");
    }
  }

  return { busy, dapp, error, result, runCall, runTx };
}

function Operations({ children }) {
  return <div className="operations">{children}</div>;
}

function AdditionExercise() {
  const { busy, error, result, runCall, runTx } = useRunner("Addition");
  const [stateA, setStateA] = useState("12");
  const [stateB, setStateB] = useState("30");
  const [pureA, setPureA] = useState("7");
  const [pureB, setPureB] = useState("11");

  return (
    <>
      <Operations>
        <Field label="Nombre 1">
          <input value={stateA} onChange={(event) => setStateA(event.target.value)} type="number" min="0" />
        </Field>
        <Field label="Nombre 2">
          <input value={stateB} onChange={(event) => setStateB(event.target.value)} type="number" min="0" />
        </Field>
        <ActionButton icon={Send} busy={busy === "Mettre a jour"} onClick={() => runTx("Mettre a jour", "setNombres", [stateA, stateB])}>
          Enregistrer
        </ActionButton>
        <ActionButton icon={Sigma} variant="secondary" busy={busy === "addition1()"} onClick={() => runCall("addition1()", "addition1")}>
          addition1()
        </ActionButton>
      </Operations>

      <Operations>
        <Field label="A">
          <input value={pureA} onChange={(event) => setPureA(event.target.value)} type="number" min="0" />
        </Field>
        <Field label="B">
          <input value={pureB} onChange={(event) => setPureB(event.target.value)} type="number" min="0" />
        </Field>
        <ActionButton icon={Plus} busy={busy === "addition2(a, b)"} onClick={() => runCall("addition2(a, b)", "addition2", [pureA, pureB])}>
          addition2()
        </ActionButton>
      </Operations>
      <ResultBox error={error} result={result} />
    </>
  );
}

function ConverterExercise() {
  const { busy, error, result, runCall } = useRunner("CryptoConverter");
  const [ether, setEther] = useState("1");
  const [wei, setWei] = useState("1000000000000000000");

  return (
    <>
      <Operations>
        <Field label="Montant Ether">
          <input value={ether} onChange={(event) => setEther(event.target.value)} type="number" min="0" />
        </Field>
        <ActionButton icon={ArrowDownUp} busy={busy === "etherEnWei()"} onClick={() => runCall("etherEnWei()", "etherEnWei", [ether])}>
          Ether vers Wei
        </ActionButton>
      </Operations>
      <Operations>
        <Field label="Montant Wei">
          <input value={wei} onChange={(event) => setWei(event.target.value)} type="number" min="0" />
        </Field>
        <ActionButton icon={ArrowDownUp} busy={busy === "weiEnEther()"} onClick={() => runCall("weiEnEther()", "weiEnEther", [wei])}>
          Wei vers Ether
        </ActionButton>
      </Operations>
      <ResultBox error={error} result={result} />
    </>
  );
}

function StringsExercise() {
  const { busy, error, result, runCall, runTx } = useRunner("GestionChaines");
  const [message, setMessage] = useState("Bonjour Web3");
  const [a, setA] = useState("Block");
  const [b, setB] = useState("chain");
  const [suffix, setSuffix] = useState(" premium");

  return (
    <>
      <Operations>
        <Field label="Message">
          <input value={message} onChange={(event) => setMessage(event.target.value)} />
        </Field>
        <ActionButton icon={Send} busy={busy === "setMessage()"} onClick={() => runTx("setMessage()", "setMessage", [message])}>
          setMessage()
        </ActionButton>
        <ActionButton icon={RefreshCw} variant="secondary" busy={busy === "getMessage()"} onClick={() => runCall("getMessage()", "getMessage")}>
          getMessage()
        </ActionButton>
      </Operations>

      <Operations>
        <Field label="Chaine A">
          <input value={a} onChange={(event) => setA(event.target.value)} />
        </Field>
        <Field label="Chaine B">
          <input value={b} onChange={(event) => setB(event.target.value)} />
        </Field>
        <ActionButton icon={Combine} busy={busy === "concatener()"} onClick={() => runCall("concatener()", "concatener", [a, b])}>
          concatener()
        </ActionButton>
        <ActionButton icon={Check} variant="secondary" busy={busy === "comparer()"} onClick={() => runCall("comparer()", "comparer", [a, b])}>
          comparer()
        </ActionButton>
        <ActionButton icon={Type} variant="secondary" busy={busy === "longueur()"} onClick={() => runCall("longueur()", "longueur", [a])}>
          longueur()
        </ActionButton>
      </Operations>

      <Operations>
        <Field label="Suffixe">
          <input value={suffix} onChange={(event) => setSuffix(event.target.value)} />
        </Field>
        <ActionButton icon={Combine} busy={busy === "concatenerAvec()"} onClick={() => runCall("concatenerAvec()", "concatenerAvec", [suffix])}>
          concatenerAvec()
        </ActionButton>
      </Operations>
      <ResultBox error={error} result={result} />
    </>
  );
}

function PositiveExercise() {
  const { busy, error, result, runCall } = useRunner("Positif");
  const [value, setValue] = useState("42");

  return (
    <>
      <Operations>
        <Field label="Entier">
          <input value={value} onChange={(event) => setValue(event.target.value)} type="number" />
        </Field>
        <ActionButton icon={Check} busy={busy === "estPositif()"} onClick={() => runCall("estPositif()", "estPositif", [value])}>
          estPositif()
        </ActionButton>
      </Operations>
      <ResultBox error={error} result={result} />
    </>
  );
}

function ParityExercise() {
  const { busy, error, result, runCall } = useRunner("Parite");
  const [value, setValue] = useState("18");

  return (
    <>
      <Operations>
        <Field label="Nombre">
          <input value={value} onChange={(event) => setValue(event.target.value)} type="number" min="0" />
        </Field>
        <ActionButton icon={Binary} busy={busy === "estPair()"} onClick={() => runCall("estPair()", "estPair", [value])}>
          estPair()
        </ActionButton>
        <ActionButton icon={Binary} variant="secondary" busy={busy === "estImpair()"} onClick={() => runCall("estImpair()", "estImpair", [value])}>
          estImpair()
        </ActionButton>
      </Operations>
      <ResultBox error={error} result={result} />
    </>
  );
}

function ArrayExercise() {
  const { busy, error, result, runCall, runTx } = useRunner("TableauSomme");
  const [number, setNumber] = useState("23");
  const [index, setIndex] = useState("0");

  return (
    <>
      <Operations>
        <Field label="Nouveau nombre">
          <input value={number} onChange={(event) => setNumber(event.target.value)} type="number" min="0" />
        </Field>
        <ActionButton icon={ListPlus} busy={busy === "ajouterNombre()"} onClick={() => runTx("ajouterNombre()", "ajouterNombre", [number])}>
          Ajouter
        </ActionButton>
        <ActionButton icon={Sigma} variant="secondary" busy={busy === "calculerSomme()"} onClick={() => runCall("calculerSomme()", "calculerSomme")}>
          Somme
        </ActionButton>
      </Operations>
      <Operations>
        <Field label="Index">
          <input value={index} onChange={(event) => setIndex(event.target.value)} type="number" min="0" />
        </Field>
        <ActionButton icon={Search} busy={busy === "getElement(index)"} onClick={() => runCall("getElement(index)", "getElement", [index])}>
          getElement()
        </ActionButton>
        <ActionButton icon={RefreshCw} variant="secondary" busy={busy === "afficheTableau()"} onClick={() => runCall("afficheTableau()", "afficheTableau")}>
          Tableau
        </ActionButton>
        <ActionButton icon={RefreshCw} variant="ghost" busy={busy === "taille()"} onClick={() => runCall("taille()", "taille")}>
          Taille
        </ActionButton>
      </Operations>
      <ResultBox error={error} result={result} />
    </>
  );
}

function RectangleExercise() {
  const { busy, error, result, runCall, runTx } = useRunner("Rectangle");
  const [x, setX] = useState("10");
  const [y, setY] = useState("20");

  return (
    <>
      <Operations>
        <Field label="X">
          <input value={x} onChange={(event) => setX(event.target.value)} type="number" min="0" />
        </Field>
        <Field label="Y">
          <input value={y} onChange={(event) => setY(event.target.value)} type="number" min="0" />
        </Field>
        <ActionButton icon={Move} busy={busy === "deplacerForme()"} onClick={() => runTx("deplacerForme()", "deplacerForme", [x, y])}>
          Deplacer
        </ActionButton>
      </Operations>
      <Operations>
        <ActionButton icon={Search} busy={busy === "afficheXY()"} onClick={() => runCall("afficheXY()", "afficheXY")}>
          afficheXY()
        </ActionButton>
        <ActionButton icon={Sigma} variant="secondary" busy={busy === "surface()"} onClick={() => runCall("surface()", "surface")}>
          surface()
        </ActionButton>
        <ActionButton icon={Type} variant="secondary" busy={busy === "afficheInfos()"} onClick={() => runCall("afficheInfos()", "afficheInfos")}>
          Infos
        </ActionButton>
        <ActionButton icon={Search} variant="ghost" busy={busy === "afficheLoLa()"} onClick={() => runCall("afficheLoLa()", "afficheLoLa")}>
          Lo / La
        </ActionButton>
      </Operations>
      <ResultBox error={error} result={result} />
    </>
  );
}

function PaymentExercise() {
  const { busy, dapp, error, result, runCall, runTx } = useRunner("Payment");
  const [amount, setAmount] = useState("0.05");

  return (
    <>
      <Operations>
        <Field label="Montant en Ether">
          <input value={amount} onChange={(event) => setAmount(event.target.value)} type="number" min="0" step="0.01" />
        </Field>
        <ActionButton
          icon={CreditCard}
          busy={busy === "receivePayment()"}
          onClick={() => runTx("receivePayment()", "receivePayment", [], { value: dapp.utils.toWei(amount) })}
        >
          Payer
        </ActionButton>
        <ActionButton icon={Send} variant="secondary" busy={busy === "withdraw()"} onClick={() => runTx("withdraw()", "withdraw")}>
          withdraw()
        </ActionButton>
      </Operations>
      <Operations>
        <ActionButton icon={Search} busy={busy === "recipient()"} onClick={() => runCall("recipient()", "recipient")}>
          Destinataire
        </ActionButton>
        <ActionButton icon={RefreshCw} variant="secondary" busy={busy === "getBalance()"} onClick={() => runCall("getBalance()", "getBalance")}>
          Solde
        </ActionButton>
      </Operations>
      <ResultBox error={error} result={result} />
    </>
  );
}

const components = {
  "1": AdditionExercise,
  "2": ConverterExercise,
  "3": StringsExercise,
  "4": PositiveExercise,
  "5": ParityExercise,
  "6": ArrayExercise,
  "7": RectangleExercise,
  "8": PaymentExercise,
};

export default function Exercises({ exercise }) {
  const CurrentExercise = components[exercise.id];
  return <CurrentExercise />;
}
