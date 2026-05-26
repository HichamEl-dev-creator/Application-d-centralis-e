pragma solidity ^0.5.16;

contract Addition {
    uint public nombre1;
    uint public nombre2;

    event NombresMisAJour(uint nombre1, uint nombre2);

    constructor(uint _nombre1, uint _nombre2) public {
        nombre1 = _nombre1;
        nombre2 = _nombre2;
    }

    function setNombres(uint _nombre1, uint _nombre2) public {
        nombre1 = _nombre1;
        nombre2 = _nombre2;
        emit NombresMisAJour(_nombre1, _nombre2);
    }

    function addition1() public view returns (uint) {
        return nombre1 + nombre2;
    }

    function addition2(uint a, uint b) public pure returns (uint) {
        return a + b;
    }
}
