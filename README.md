# PFM - dApp pour les TP Solidity

dApp complete pour les 8 exercices du TP3, realisee avec Truffle, Ganache, ReactJS et Web3.js.

## Stack

- Smart contracts Solidity compatibles `solc 0.5.16`
- Migrations Truffle sur Ganache `127.0.0.1:7545`
- Frontend React + Vite + React Router
- Connexion MetaMask si disponible, sinon provider Ganache local

## Installation

```bash
npm install
```

## Compilation et deploiement

Lancer Ganache UI sur le port `7545`, puis :

```bash
npm run compile
npm run migrate
```

Les artefacts Truffle sont copies automatiquement dans `public/contracts` pour le frontend.

## Frontend

```bash
npm run dev
```

Ouvrir l'URL affichee par Vite, generalement `http://127.0.0.1:5173`.

## MetaMask et Ganache

Pour afficher les vrais blocs Ganache et le solde de test, MetaMask doit etre sur le
reseau local Ganache, pas sur Ethereum Mainnet.

Configuration conseillee :

- RPC URL : `http://127.0.0.1:7545`
- Identifiant de la chaine dans MetaMask : `1337` si Ganache affiche cette valeur
- Network ID attendu par les artefacts Truffle : `5777`
- Symbole : `ETH`

Importer une cle privee Ganache ajoute seulement le compte dans MetaMask. Si MetaMask
reste sur Ethereum Mainnet (`Network ID = 1`), le compte importe apparaitra avec `0 ETH`
et l'application lira les blocs du Mainnet au lieu des blocs locaux. Dans ce cas,
l'application affiche `Mauvais reseau` et bloque les appels aux contrats.

Si MetaMask affiche le message `L'URL de RPC ... a renvoye un ID de chaine different
(1337)`, il faut mettre `1337` dans le champ `Identifiant de la chaine`. Le `5777`
reste utile cote Truffle comme identifiant de reseau de deploiement.

## Structure

- `contracts/` : les 8 contrats Solidity du TP3.
- `migrations/` : script de deploiement Truffle.
- `src/pages/` : sommaire et pages d'exercices.
- `src/components/` : panneaux blockchain, transaction, formulaire et resultat.
- `src/lib/useDapp.js` : connexion Web3, chargement des contrats et execution des appels.
- `docs/RAPPORT.md` : rapport synthetique du projet.
