// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {PixelMintNFT} from "../PixelMintNFT.sol";
import {PixelMintNFTTestBase} from "./PixelMintNFT.Base.t.sol";

contract PixelMintNFTFuzzTest is PixelMintNFTTestBase {
    function testFuzz_ExactFeeMintsAndForwards(uint256 fee) public {
        fee = bound(fee, 0, 50 ether);
        vm.prank(owner);
        nft.setMintFee(fee);

        uint256 tBefore = treasury.balance;
        uint256 aBefore = alice.balance;
        vm.prank(alice);
        uint256 id = nft.mint{value: fee}(URI);

        assertEq(id, 1);
        assertEq(nft.ownerOf(1), alice);
        assertEq(treasury.balance, tBefore + fee);
        assertEq(alice.balance, aBefore - fee);
        assertEq(address(nft).balance, 0);
    }

    function testFuzz_WrongFeeReverts(uint256 fee, uint256 sent) public {
        fee = bound(fee, 0, 50 ether);
        sent = bound(sent, 0, 50 ether);
        vm.assume(sent != fee);
        vm.prank(owner);
        nft.setMintFee(fee);

        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(PixelMintNFT.WrongFee.selector, fee, sent));
        nft.mint{value: sent}(URI);
        assertEq(nft.totalMinted(), 0);
        assertEq(address(nft).balance, 0);
    }

    function testFuzz_SequentialIds(uint8 n, string calldata uri) public {
        vm.assume(bytes(uri).length > 0);
        uint256 count = bound(n, 1, 40);
        for (uint256 i = 1; i <= count; i++) {
            address minter = i % 2 == 0 ? alice : bob;
            vm.prank(minter);
            assertEq(nft.mint{value: FEE}(uri), i);
            assertEq(nft.ownerOf(i), minter);
            assertEq(nft.tokenURI(i), uri);
        }
        assertEq(nft.totalMinted(), count);
        assertEq(treasury.balance, count * FEE);
        assertEq(address(nft).balance, 0);
    }

    function testFuzz_SetTreasuryNonZero(address newTreasury) public {
        vm.assume(newTreasury != address(0));
        vm.prank(owner);
        nft.setTreasury(newTreasury);
        assertEq(nft.treasury(), newTreasury);
    }

    function testFuzz_NonOwnerCannotSetFee(address caller, uint256 fee) public {
        vm.assume(caller != owner);
        vm.prank(caller);
        vm.expectRevert();
        nft.setMintFee(fee);
        assertEq(nft.mintFee(), FEE);
    }
}
