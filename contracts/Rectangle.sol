pragma solidity ^0.5.16;

contract Forme {
    uint public x;
    uint public y;

    event FormeDeplacee(uint x, uint y);

    constructor(uint _x, uint _y) public {
        x = _x;
        y = _y;
    }

    function deplacerForme(uint dx, uint dy) public {
        x = dx;
        y = dy;
        emit FormeDeplacee(dx, dy);
    }

    function afficheXY() public view returns (uint, uint) {
        return (x, y);
    }

    function afficheInfos() public pure returns (string memory);

    function surface() public view returns (uint);
}

contract Rectangle is Forme {
    uint public lo;
    uint public la;

    constructor(uint _x, uint _y, uint _lo, uint _la) Forme(_x, _y) public {
        lo = _lo;
        la = _la;
    }

    function surface() public view returns (uint) {
        return lo * la;
    }

    function afficheInfos() public pure returns (string memory) {
        return "Je suis Rectangle";
    }

    function afficheLoLa() public view returns (uint, uint) {
        return (lo, la);
    }
}
