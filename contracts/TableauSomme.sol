pragma solidity ^0.5.16;
pragma experimental ABIEncoderV2;

contract TableauSomme {
    uint[] public nombres;

    event NombreAjoute(uint nombre, uint nouvelleTaille);

    constructor() public {
        nombres.push(4);
        nombres.push(8);
        nombres.push(15);
        nombres.push(16);
    }

    function ajouterNombre(uint nombre) public {
        nombres.push(nombre);
        emit NombreAjoute(nombre, nombres.length);
    }

    function getElement(uint index) public view returns (uint) {
        require(index < nombres.length, "Index inexistant");
        return nombres[index];
    }

    function afficheTableau() public view returns (uint[] memory) {
        return nombres;
    }

    function calculerSomme() public view returns (uint) {
        uint somme = 0;
        for (uint i = 0; i < nombres.length; i++) {
            somme += nombres[i];
        }
        return somme;
    }

    function taille() public view returns (uint) {
        return nombres.length;
    }
}
