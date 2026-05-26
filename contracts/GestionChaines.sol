pragma solidity ^0.5.16;

contract GestionChaines {
    string public message;

    event MessageMisAJour(string message);

    constructor(string memory _message) public {
        message = _message;
    }

    function setMessage(string memory _message) public {
        message = _message;
        emit MessageMisAJour(_message);
    }

    function getMessage() public view returns (string memory) {
        return message;
    }

    function concatener(string memory a, string memory b) public pure returns (string memory) {
        return string(abi.encodePacked(a, b));
    }

    function concatenerAvec(string memory autre) public view returns (string memory) {
        return string(abi.encodePacked(message, autre));
    }

    function longueur(string memory s) public pure returns (uint) {
        return bytes(s).length;
    }

    function comparer(string memory a, string memory b) public pure returns (bool) {
        return keccak256(abi.encodePacked(a)) == keccak256(abi.encodePacked(b));
    }
}
