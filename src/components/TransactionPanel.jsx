import { Activity, Boxes, Database, Fuel, Hash, Send, Wallet } from "lucide-react";
import { txStatusLabel } from "../lib/formatters.js";
import { useDapp } from "../lib/useDapp.js";

function DetailRow({ label, value, mono = false }) {
  return (
    <div className="detail-row">
      <dt>{label}</dt>
      <dd className={mono ? "mono-value" : ""}>{value === undefined || value === null || value === "" ? "Indisponible" : value}</dd>
    </div>
  );
}

export default function TransactionPanel() {
  const { lastTx } = useDapp();
  const eventNames = lastTx?.eventNames || [];

  return (
    <section className="side-panel">
      <div className="panel-heading">
        <div>
          <span className="eyebrow">Transaction</span>
          <h2>Details derniere transaction</h2>
        </div>
        <Activity size={20} aria-hidden="true" />
      </div>

      {lastTx ? (
        <>
          <dl className="detail-list">
            <DetailRow label={<><Hash size={16} /> Transaction hash</>} value={lastTx.transactionHash} mono />
            <DetailRow label={<><Send size={16} /> Methode appelee</>} value={`${lastTx.contractName}.${lastTx.method}()`} mono />
            <DetailRow label={<><Wallet size={16} /> From</>} value={lastTx.from} mono />
            <DetailRow label={<><Database size={16} /> To</>} value={lastTx.to} mono />
            <DetailRow label={<><Boxes size={16} /> Block number</>} value={lastTx.blockNumber} mono />
            <DetailRow label="Block hash" value={lastTx.blockHash} mono />
            <DetailRow label="Transaction index" value={lastTx.transactionIndex} mono />
            <DetailRow label={<><Fuel size={16} /> Gas utilise</>} value={lastTx.gasUsed} mono />
            <DetailRow label="Cumulative gas used" value={lastTx.cumulativeGasUsed} mono />
            <DetailRow label={<><Activity size={16} /> Statut</>} value={txStatusLabel(lastTx.status)} />
          </dl>

          <div className="event-list">
            <span>Evenements emis</span>
            {eventNames.length ? (
              eventNames.map((eventName) => {
                const eventData = lastTx.events?.[eventName];
                return (
                  <div className="event-detail" key={eventName}>
                    <strong>{eventName}</strong>
                    {eventData?.address ? <code>{eventData.address}</code> : null}
                  </div>
                );
              })
            ) : (
              <em>Aucun evenement detecte pour cette transaction.</em>
            )}
          </div>
        </>
      ) : (
        <p className="empty-state">Aucune transaction envoyee depuis cette session.</p>
      )}
    </section>
  );
}
