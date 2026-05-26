const Addition = artifacts.require("Addition");
const CryptoConverter = artifacts.require("CryptoConverter");
const GestionChaines = artifacts.require("GestionChaines");
const Positif = artifacts.require("Positif");
const Parite = artifacts.require("Parite");
const TableauSomme = artifacts.require("TableauSomme");
const Rectangle = artifacts.require("Rectangle");
const Payment = artifacts.require("Payment");

module.exports = async function (deployer, network, accounts) {
  const recipient = accounts[0];

  await deployer.deploy(Addition, 12, 30);
  await deployer.deploy(CryptoConverter);
  await deployer.deploy(GestionChaines, "Bonjour Solidity");
  await deployer.deploy(Positif);
  await deployer.deploy(Parite);
  await deployer.deploy(TableauSomme);
  await deployer.deploy(Rectangle, 10, 20, 12, 7);
  await deployer.deploy(Payment, recipient);
};
