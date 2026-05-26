pragma solidity ^0.5.16;

contract Positif {
    function estPositif(int nombre) public pure returns (bool) {
        return nombre >= 0;
    }
}
