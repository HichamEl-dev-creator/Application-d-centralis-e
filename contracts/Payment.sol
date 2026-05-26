pragma solidity ^0.5.16;

contract Payment {
    address payable public recipient;

    event PaiementRecu(address indexed sender, uint montant);
    event RetraitEffectue(address indexed recipient, uint montant);

    constructor(address payable _recipient) public {
        require(_recipient != address(0), "Destinataire invalide");
        recipient = _recipient;
    }

    function receivePayment() public payable {
        require(msg.value > 0, "Le montant doit etre superieur a 0");
        emit PaiementRecu(msg.sender, msg.value);
    }

    function withdraw() public {
        require(msg.sender == recipient, "Seul le destinataire peut retirer");
        uint montant = address(this).balance;
        recipient.transfer(montant);
        emit RetraitEffectue(recipient, montant);
    }

    function getBalance() public view returns (uint) {
        return address(this).balance;
    }
}
