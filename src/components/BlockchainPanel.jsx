import { Activity, AlertTriangle, Blocks, CircleDot, Database, Fuel, RefreshCw, Wallet } from "lucide-react";
import { formatTimestamp } from "../lib/formatters.js";
import { useDapp } from "../lib/useDapp.js";
import ActionButton from "./ActionButton.jsx";

function DetailRow({ label, value, mono = false }) {
  return (
    <div className="detail-row">
      <dt>{label}</dt>
      <dd className={mono ? "mono-value" : ""}>{value === undefined || value === null || value === "" ? "Indisponible" : value}</dd>
    </div>
  );
}

export default function BlockchainPanel({ contractName }) {
  const {
    account,
    accountBalance,
    block,
    connectWallet,
    error,
    initialise,
    isExpectedNetwork,
    networkId,
    providerName,
    status,
    supportedNetworkIds,
    switchToGanache,
    contracts,
    utils,
  } = useDapp();
  const contractAddress = contractName ? contracts[contractName]?.options?.address : "";
  const balance = accountBalance
    ? `${Number(utils.fromWei(accountBalance)).toLocaleString("fr-FR", { maximumFractionDigits: 4 })} ETH`
    : "Indisponible";

  return (
    <section className="side-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Blockchain</span>
          <h2>Infos du reseau</h2>
        </div>
        <span className={`status-dot ${status === "Pret" ? "ok" : "warn"}`} />
      </div>

      <dl className="detail-list">
        <DetailRow label={<><CircleDot size={16} /> Statut</>} value={status} />
        <DetailRow label={<><Database size={16} /> Provider</>} value={providerName} />
        <DetailRow label="Network ID" value={networkId} mono />
        {supportedNetworkIds.length ? (
          <DetailRow label="Reseau attendu" value={supportedNetworkIds.join(" ou ")} mono />
        ) : null}
        <DetailRow label={<><Wallet size={16} /> Compte connecte</>} value={account} mono />
        <DetailRow label={<><Activity size={16} /> Solde ETH</>} value={balance} />
        <DetailRow label="Solde Wei" value={accountBalance} mono />
        {contractName ? (
          <DetailRow label={`Contrat ${contractName}`} value={contractAddress} mono />
        ) : null}
      </dl>

      <div className="detail-section">
        <h3>Dernier bloc</h3>
        <dl className="detail-list compact">
          <DetailRow label={<><Blocks size={16} /> Numero</>} value={block?.number} mono />
          <DetailRow label="Hash" value={block?.hash} mono />
          <DetailRow label="Parent hash" value={block?.parentHash} mono />
          <DetailRow label="Timestamp" value={formatTimestamp(block?.timestamp)} />
          <DetailRow label="Transactions" value={block?.transactions?.length ?? "0"} />
          <DetailRow label={<><Fuel size={16} /> Gas utilise</>} value={block?.gasUsed} mono />
          <DetailRow label="Gas limit" value={block?.gasLimit} mono />
        </dl>
      </div>

      {error ? <p className="inline-error">{error}</p> : null}
      {!isExpectedNetwork ? (
        <div className="network-warning">
          <AlertTriangle size={18} aria-hidden="true" />
          <span>Change MetaMask vers le reseau Ganache Local pour voir tes 8 blocs, ton solde de test et signer les transactions locales.</span>
        </div>
      ) : null}

      <div className="panel-actions">
        {!isExpectedNetwork ? (
          <ActionButton icon={Database} variant="secondary" onClick={switchToGanache}>
            Passer a Ganache
          </ActionButton>
        ) : null}
        <ActionButton icon={Wallet} variant="secondary" onClick={connectWallet}>
          Connecter
        </ActionButton>
        <ActionButton icon={RefreshCw} variant="ghost" onClick={initialise}>
          Actualiser
        </ActionButton>
      </div>
    </section>
  );
}
