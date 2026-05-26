import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import Web3 from "web3";

const CONTRACTS = [
  "Addition",
  "CryptoConverter",
  "GestionChaines",
  "Positif",
  "Parite",
  "TableauSomme",
  "Rectangle",
  "Payment",
];

const GANACHE_URL = import.meta.env.VITE_GANACHE_URL || "http://127.0.0.1:7545";
const DappContext = createContext(null);

function toHexChainId(value) {
  const raw = String(value || "5777").trim();
  if (raw.startsWith("0x")) return raw;
  return `0x${Number(raw).toString(16)}`;
}

function getReadableError(error) {
  if (!error) return "Erreur inconnue";
  if (error.message) return error.message.replace("Returned error: ", "");
  return String(error);
}

async function fetchArtifact(name) {
  const response = await fetch(`/contracts/${name}.json`, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Artefact ${name}.json introuvable. Lancez npm run compile puis npm run migrate.`);
  }
  return response.json();
}

function getDeployment(artifact, networkId) {
  if (artifact.networks?.[networkId]) return artifact.networks[networkId];
  return null;
}

function getSupportedNetworkIds(artifacts) {
  return [...new Set(artifacts.flatMap((artifact) => Object.keys(artifact.networks || {})))];
}

function buildWrongNetworkMessage(currentNetworkId, supportedNetworkIds) {
  const expected = supportedNetworkIds.length ? supportedNetworkIds.join(" ou ") : "Ganache";
  return `MetaMask est connecte au reseau ${currentNetworkId}. Le projet est deploye sur Ganache (${expected}). Selectionnez le reseau Ganache Local dans MetaMask puis actualisez.`;
}

export function DappProvider({ children }) {
  const [web3, setWeb3] = useState(null);
  const [contracts, setContracts] = useState({});
  const [account, setAccount] = useState("");
  const [accountBalance, setAccountBalance] = useState("");
  const [accounts, setAccounts] = useState([]);
  const [networkId, setNetworkId] = useState("");
  const [block, setBlock] = useState(null);
  const [lastTx, setLastTx] = useState(null);
  const [status, setStatus] = useState("Chargement");
  const [error, setError] = useState("");
  const [providerName, setProviderName] = useState("Ganache");
  const [supportedNetworkIds, setSupportedNetworkIds] = useState([]);
  const isExpectedNetwork = !supportedNetworkIds.length || supportedNetworkIds.includes(String(networkId));

  const refreshBlock = useCallback(async (client = web3) => {
    if (!client) return null;
    const blockNumber = await client.eth.getBlockNumber();
    const currentBlock = await client.eth.getBlock(blockNumber);
    setBlock(currentBlock);
    return currentBlock;
  }, [web3]);

  const refreshAccountBalance = useCallback(async (client = web3, selectedAccount = account) => {
    if (!client || !selectedAccount) {
      setAccountBalance("");
      return "";
    }

    const balance = await client.eth.getBalance(selectedAccount);
    setAccountBalance(balance);
    return balance;
  }, [account, web3]);

  const initialise = useCallback(async () => {
    setError("");
    setStatus("Connexion");

    try {
      const provider = window.ethereum || new Web3.providers.HttpProvider(GANACHE_URL);
      const client = new Web3(provider);
      const id = String(await client.eth.net.getId());
      const availableAccounts = await client.eth.getAccounts();
      const selectedAccount = availableAccounts[0] || "";
      const artifactList = await Promise.all(CONTRACTS.map(fetchArtifact));
      const nextSupportedNetworkIds = getSupportedNetworkIds(artifactList);
      const hasExpectedNetwork = !nextSupportedNetworkIds.length || nextSupportedNetworkIds.includes(id);
      const loadedContracts = {};

      setWeb3(client);
      setNetworkId(id);
      setAccounts(availableAccounts);
      setAccount(selectedAccount);
      setProviderName(window.ethereum ? "MetaMask" : "Ganache");
      setSupportedNetworkIds(nextSupportedNetworkIds);

      if (!hasExpectedNetwork) {
        setContracts({});
        setBlock(null);
        setAccountBalance("");
        setLastTx(null);
        setStatus("Mauvais reseau");
        setError(buildWrongNetworkMessage(id, nextSupportedNetworkIds));
        return {
          account: selectedAccount,
          accounts: availableAccounts,
          client,
        };
      }

      artifactList.forEach((artifact, index) => {
        const deployment = getDeployment(artifact, id);
        if (deployment?.address) {
          loadedContracts[CONTRACTS[index]] = new client.eth.Contract(artifact.abi, deployment.address);
        }
      });

      setContracts(loadedContracts);
      const blockNumber = await client.eth.getBlockNumber();
      const currentBlock = await client.eth.getBlock(blockNumber);
      const balance = selectedAccount ? await client.eth.getBalance(selectedAccount) : "";
      setBlock(currentBlock);
      setAccountBalance(balance);
      setStatus(Object.keys(loadedContracts).length ? "Pret" : "Contrats non deployes");
      return {
        account: selectedAccount,
        accounts: availableAccounts,
        client,
      };
    } catch (err) {
      setStatus("Hors ligne");
      setError(getReadableError(err));
      return null;
    }
  }, []);

  const switchToGanache = useCallback(async () => {
    if (!window.ethereum) {
      return initialise();
    }

    const chainId = toHexChainId(import.meta.env.VITE_GANACHE_CHAIN_ID || "1337");

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId }],
      });
    } catch (err) {
      if (err?.code !== 4902) {
        throw err;
      }

      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [{
          chainId,
          chainName: "Ganache Local",
          nativeCurrency: {
            name: "Ether",
            symbol: "ETH",
            decimals: 18,
          },
          rpcUrls: [GANACHE_URL],
        }],
      });

      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId }],
      });
    }

    return initialise();
  }, [initialise, supportedNetworkIds]);

  useEffect(() => {
    initialise();
  }, [initialise]);

  useEffect(() => {
    if (!window.ethereum) return undefined;

    const handleAccountsChanged = (nextAccounts) => {
      const selectedAccount = nextAccounts[0] || "";
      setAccounts(nextAccounts);
      setAccount(selectedAccount);
      if (isExpectedNetwork) {
        refreshAccountBalance(web3, selectedAccount);
      } else {
        setAccountBalance("");
      }
    };
    const handleChainChanged = () => initialise();

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum.removeListener("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, [initialise, isExpectedNetwork, refreshAccountBalance, web3]);

  const connectWallet = useCallback(async () => {
    let client = web3;

    if (!client) {
      const initialized = await initialise();
      client = initialized?.client || null;
      if (initialized?.account) return initialized.account;
    }

    if (window.ethereum) {
      const nextAccounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      const selectedAccount = nextAccounts[0] || "";
      setAccounts(nextAccounts);
      setAccount(selectedAccount);
      if (isExpectedNetwork) {
        await refreshAccountBalance(client, selectedAccount);
      } else {
        setAccountBalance("");
      }
      return selectedAccount;
    }

    if (!client) {
      throw new Error("Provider Web3 indisponible.");
    }

    const nextAccounts = await client.eth.getAccounts();
    const selectedAccount = nextAccounts[0] || "";
    setAccounts(nextAccounts);
    setAccount(selectedAccount);
    if (isExpectedNetwork) {
      await refreshAccountBalance(client, selectedAccount);
    } else {
      setAccountBalance("");
    }
    return selectedAccount;
  }, [initialise, isExpectedNetwork, refreshAccountBalance, web3]);

  const getContract = useCallback((name) => {
    const contract = contracts[name];
    if (!contract) {
      throw new Error(`Contrat ${name} non disponible sur le reseau courant.`);
    }
    return contract;
  }, [contracts]);

  const call = useCallback(async (contractName, method, args = []) => {
    if (!isExpectedNetwork) {
      throw new Error(buildWrongNetworkMessage(networkId, supportedNetworkIds));
    }

    const contract = getContract(contractName);
    return contract.methods[method](...args).call({ from: account || undefined });
  }, [account, getContract, isExpectedNetwork, networkId, supportedNetworkIds]);

  const send = useCallback(async (contractName, method, args = [], options = {}) => {
    if (!isExpectedNetwork) {
      throw new Error(buildWrongNetworkMessage(networkId, supportedNetworkIds));
    }

    const contract = getContract(contractName);
    let from = account;

    if (!from) {
      from = await connectWallet();
    }

    if (!from) {
      throw new Error("Aucun compte disponible pour envoyer la transaction.");
    }

    const receipt = await contract.methods[method](...args).send({
      from,
      value: options.value || "0",
    });
    const eventNames = Object.keys(receipt.events || {});

    setLastTx({
      contractName,
      eventNames,
      method,
      ...receipt,
    });
    await refreshBlock();
    await refreshAccountBalance(web3, from);
    return receipt;
  }, [account, connectWallet, getContract, isExpectedNetwork, networkId, refreshAccountBalance, refreshBlock, supportedNetworkIds, web3]);

  const utils = useMemo(() => ({
    toWei: (value) => web3?.utils.toWei(String(value || "0"), "ether") || "0",
    fromWei: (value) => web3?.utils.fromWei(String(value || "0"), "ether") || "0",
  }), [web3]);

  const value = useMemo(() => ({
    account,
    accountBalance,
    accounts,
    block,
    call,
    connectWallet,
    contracts,
    error,
    initialise,
    isExpectedNetwork,
    lastTx,
    networkId,
    providerName,
    refreshAccountBalance,
    refreshBlock,
    send,
    status,
    supportedNetworkIds,
    switchToGanache,
    utils,
    web3,
  }), [
    account,
    accountBalance,
    accounts,
    block,
    call,
    connectWallet,
    contracts,
    error,
    initialise,
    isExpectedNetwork,
    lastTx,
    networkId,
    providerName,
    refreshAccountBalance,
    refreshBlock,
    send,
    status,
    supportedNetworkIds,
    switchToGanache,
    utils,
    web3,
  ]);

  return React.createElement(DappContext.Provider, { value }, children);
}

export function useDapp() {
  const context = useContext(DappContext);
  if (!context) throw new Error("useDapp doit etre utilise dans DappProvider");
  return context;
}
