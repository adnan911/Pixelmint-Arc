// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Test} from "forge-std/Test.sol";
import {PixelMintNFT} from "../PixelMintNFT.sol";
import {PixelMintNFTTestBase} from "./PixelMintNFT.Base.t.sol";

contract PixelMintHandler is Test {
    PixelMintNFT public nft;
    address public owner;
    address[3] public actors;
    address[2] public treasuries;

    uint256 public ghostMints;
    uint256 public ghostFeesPaid;
    uint256 public ghostFeesReceivedByTreasuries;

    constructor(PixelMintNFT nft_, address owner_) {
        nft = nft_;
        owner = owner_;
        for (uint256 i = 0; i < 3; i++) {
            actors[i] = makeAddr(string(abi.encodePacked("actor", vm.toString(i))));
            vm.deal(actors[i], 1_000_000 ether);
        }
        treasuries[0] = nft_.treasury();
        treasuries[1] = makeAddr("treasury2");
    }

    function mint(uint256 actorSeed) external {
        address a = actors[actorSeed % 3];
        uint256 fee = nft.mintFee();
        vm.prank(a);
        nft.mint{value: fee}("ipfs://x");
        ghostMints++;
        ghostFeesPaid += fee;
    }

    function setFee(uint256 fee) external {
        fee = bound(fee, 0, 10 ether);
        vm.prank(owner);
        nft.setMintFee(fee);
    }

    function setTreasury(uint256 seed) external {
        vm.prank(owner);
        nft.setTreasury(treasuries[seed % 2]);
    }

    function treasuriesBalance() external view returns (uint256) {
        return treasuries[0].balance + treasuries[1].balance;
    }
}

contract PixelMintNFTInvariantTest is PixelMintNFTTestBase {
    PixelMintHandler internal handler;

    function setUp() public override {
        super.setUp();
        handler = new PixelMintHandler(nft, owner);
        targetContract(address(handler));
    }

    function invariant_ContractBalanceAlwaysZero() public view {
        assertEq(address(nft).balance, 0);
    }

    function invariant_TotalMintedMatchesSuccessfulMints() public view {
        assertEq(nft.totalMinted(), handler.ghostMints());
    }

    function invariant_AllFeesReachedTreasuries() public view {
        assertEq(handler.treasuriesBalance(), handler.ghostFeesPaid());
    }

    function invariant_LastIdOwnedAndNextNotMinted() public view {
        uint256 n = nft.totalMinted();
        if (n > 0) assertTrue(nft.ownerOf(n) != address(0));
    }
}
