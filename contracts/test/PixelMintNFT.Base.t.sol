// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {PixelMintNFT} from "../PixelMintNFT.sol";

abstract contract PixelMintNFTTestBase is Test {
    PixelMintNFT internal nft;
    address internal owner = makeAddr("owner");
    address internal treasury = makeAddr("treasury");
    address internal alice = makeAddr("alice");
    address internal bob = makeAddr("bob");

    uint256 internal constant FEE = 0.1 ether;
    string internal constant URI = "ipfs://pixel/1.json";

    event PixelMinted(address indexed minter, uint256 indexed tokenId, string tokenURI, uint256 fee);
    event MintFeeUpdated(uint256 previousFee, uint256 newFee);
    event TreasuryUpdated(address indexed previousTreasury, address indexed newTreasury);

    function setUp() public virtual {
        nft = new PixelMintNFT(owner, treasury, FEE);
        vm.deal(alice, 100 ether);
        vm.deal(bob, 100 ether);
    }
}
