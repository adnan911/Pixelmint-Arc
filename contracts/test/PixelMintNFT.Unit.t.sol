// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {IERC721Errors} from "@openzeppelin/contracts/interfaces/draft-IERC6093.sol";
import {PixelMintNFT} from "../PixelMintNFT.sol";
import {PixelMintNFTTestBase} from "./PixelMintNFT.Base.t.sol";
import {
    AcceptingTreasury,
    NoReceiveTreasury,
    RevertingTreasury,
    ReentrantTreasury,
    GoodReceiver,
    RevertingReceiver,
    WrongSelectorReceiver,
    NoHookCaller
} from "../test-helpers/PixelMintHelpers.sol";

contract PixelMintNFTUnitTest is PixelMintNFTTestBase {
    // ---------------- deployment ----------------

    function test_Constructor_SetsState() public view {
        assertEq(nft.owner(), owner);
        assertEq(nft.treasury(), treasury);
        assertEq(nft.mintFee(), FEE);
        assertEq(nft.totalMinted(), 0);
        assertEq(nft.name(), "PixelMint");
        assertEq(nft.symbol(), "PXMINT");
    }

    function test_Constructor_RevertsOnZeroTreasury() public {
        vm.expectRevert(PixelMintNFT.ZeroTreasury.selector);
        new PixelMintNFT(owner, address(0), FEE);
    }

    function test_Constructor_RevertsOnZeroOwner() public {
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableInvalidOwner.selector, address(0)));
        new PixelMintNFT(address(0), treasury, FEE);
    }

    function test_Constructor_AllowsZeroFeeAndTreasuryEqualOwner() public {
        PixelMintNFT n = new PixelMintNFT(owner, owner, 0);
        assertEq(n.mintFee(), 0);
        assertEq(n.treasury(), owner);
    }

    // ---------------- mint happy path ----------------

    function test_Mint_HappyPath() public {
        vm.prank(alice);
        uint256 id = nft.mint{value: FEE}(URI);
        assertEq(id, 1);
        assertEq(nft.ownerOf(1), alice);
        assertEq(nft.balanceOf(alice), 1);
        assertEq(nft.tokenURI(1), URI);
        assertEq(nft.totalMinted(), 1);
    }

    function test_Mint_EmitsPixelMinted() public {
        vm.expectEmit(true, true, false, true, address(nft));
        emit PixelMinted(alice, 1, URI, FEE);
        vm.prank(alice);
        nft.mint{value: FEE}(URI);
    }

    function test_Mint_EmitsTransfer() public {
        vm.expectEmit(true, true, true, false, address(nft));
        emit Transfer(address(0), alice, 1);
        vm.prank(alice);
        nft.mint{value: FEE}(URI);
    }

    event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);

    function test_Mint_ForwardsFeeToTreasuryAndContractHoldsZero() public {
        uint256 tBefore = treasury.balance;
        uint256 aBefore = alice.balance;
        vm.prank(alice);
        nft.mint{value: FEE}(URI);
        assertEq(treasury.balance, tBefore + FEE);
        assertEq(alice.balance, aBefore - FEE);
        assertEq(address(nft).balance, 0);
    }

    function test_Mint_ZeroFeeAllowed() public {
        vm.prank(owner);
        nft.setMintFee(0);
        uint256 tBefore = treasury.balance;
        vm.prank(alice);
        uint256 id = nft.mint(URI);
        assertEq(id, 1);
        assertEq(treasury.balance, tBefore);
        assertEq(address(nft).balance, 0);
    }

    function test_Mint_SequentialIdsAcrossMinters() public {
        vm.prank(alice);
        assertEq(nft.mint{value: FEE}("a"), 1);
        vm.prank(bob);
        assertEq(nft.mint{value: FEE}("b"), 2);
        vm.prank(alice);
        assertEq(nft.mint{value: FEE}("c"), 3);
        assertEq(nft.ownerOf(1), alice);
        assertEq(nft.ownerOf(2), bob);
        assertEq(nft.ownerOf(3), alice);
        assertEq(nft.tokenURI(2), "b");
        assertEq(nft.totalMinted(), 3);
        assertEq(nft.balanceOf(alice), 2);
        assertEq(treasury.balance, 3 * FEE);
        assertEq(address(nft).balance, 0);
    }

    function test_Mint_TokenIdsDoNotSkipAfterFailedMint() public {
        vm.prank(alice);
        nft.mint{value: FEE}("a");
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(PixelMintNFT.WrongFee.selector, FEE, 0));
        nft.mint("b");
        vm.prank(alice);
        assertEq(nft.mint{value: FEE}("c"), 2);
    }

    // ---------------- mint reverts ----------------

    function test_Mint_RevertsOnUnderpay() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(PixelMintNFT.WrongFee.selector, FEE, FEE - 1));
        nft.mint{value: FEE - 1}(URI);
    }

    function test_Mint_RevertsOnOverpay() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(PixelMintNFT.WrongFee.selector, FEE, FEE + 1));
        nft.mint{value: FEE + 1}(URI);
    }

    function test_Mint_RevertsOnZeroValueWhenFeeNonZero() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(PixelMintNFT.WrongFee.selector, FEE, 0));
        nft.mint(URI);
    }

    function test_Mint_RevertsOnValueWhenFeeZero() public {
        vm.prank(owner);
        nft.setMintFee(0);
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(PixelMintNFT.WrongFee.selector, 0, 1));
        nft.mint{value: 1}(URI);
    }

    function test_Mint_RevertsOnEmptyURI() public {
        vm.prank(alice);
        vm.expectRevert(PixelMintNFT.EmptyTokenURI.selector);
        nft.mint{value: FEE}("");
        assertEq(nft.totalMinted(), 0);
    }

    function test_Mint_WrongFeeCheckedBeforeEmptyURI() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(PixelMintNFT.WrongFee.selector, FEE, 0));
        nft.mint("");
    }

    // ---------------- treasury failure ----------------

    function test_Mint_RevertsAndRollsBackWhenTreasuryReverts() public {
        RevertingTreasury bad = new RevertingTreasury();
        vm.prank(owner);
        nft.setTreasury(address(bad));

        uint256 aBefore = alice.balance;
        vm.prank(alice);
        vm.expectRevert(PixelMintNFT.TreasuryTransferFailed.selector);
        nft.mint{value: FEE}(URI);

        assertEq(nft.totalMinted(), 0);
        assertEq(nft.balanceOf(alice), 0);
        assertEq(alice.balance, aBefore);
        assertEq(address(nft).balance, 0);
        assertEq(address(bad).balance, 0);
        vm.expectRevert(abi.encodeWithSelector(IERC721Errors.ERC721NonexistentToken.selector, 1));
        nft.ownerOf(1);
    }

    function test_Mint_RevertsWhenTreasuryHasNoReceive() public {
        NoReceiveTreasury bad = new NoReceiveTreasury();
        vm.prank(owner);
        nft.setTreasury(address(bad));
        vm.prank(alice);
        vm.expectRevert(PixelMintNFT.TreasuryTransferFailed.selector);
        nft.mint{value: FEE}(URI);
    }

    function test_Mint_ContractTreasuryReceivesFee() public {
        AcceptingTreasury t = new AcceptingTreasury();
        vm.prank(owner);
        nft.setTreasury(address(t));
        vm.prank(alice);
        nft.mint{value: FEE}(URI);
        assertEq(address(t).balance, FEE);
        assertEq(address(nft).balance, 0);
    }

    function test_Mint_TreasuryReentrancyBlocked() public {
        ReentrantTreasury t = new ReentrantTreasury(address(nft));
        vm.prank(owner);
        nft.setTreasury(address(t));
        vm.prank(alice);
        nft.mint{value: FEE}(URI);
        assertTrue(t.attempted());
        assertFalse(t.reentrySucceeded());
        assertEq(nft.totalMinted(), 1);
        assertEq(address(t).balance, FEE);
        assertEq(address(nft).balance, 0);
    }

    // ---------------- receiver contracts ----------------

    function test_Mint_ToGoodReceiverContract() public {
        GoodReceiver r = new GoodReceiver();
        vm.deal(address(r), 1 ether);
        uint256 id = r.doMint{value: FEE}(address(nft), URI);
        assertEq(id, 1);
        assertEq(nft.ownerOf(1), address(r));
        assertEq(treasury.balance, FEE);
    }

    function test_Mint_RevertsWhenReceiverReverts() public {
        RevertingReceiver r = new RevertingReceiver();
        vm.deal(address(r), 1 ether);
        vm.expectRevert(bytes("receiver says no"));
        r.doMint{value: FEE}(address(nft), URI);
        assertEq(nft.totalMinted(), 0);
        assertEq(treasury.balance, 0);
        assertEq(address(nft).balance, 0);
    }

    function test_Mint_RevertsWhenReceiverReturnsWrongSelector() public {
        WrongSelectorReceiver r = new WrongSelectorReceiver();
        vm.deal(address(r), 1 ether);
        vm.expectRevert(abi.encodeWithSelector(IERC721Errors.ERC721InvalidReceiver.selector, address(r)));
        r.doMint{value: FEE}(address(nft), URI);
        assertEq(nft.totalMinted(), 0);
        assertEq(treasury.balance, 0);
    }

    function test_Mint_RevertsWhenContractLacksReceiverHook() public {
        NoHookCaller r = new NoHookCaller();
        vm.deal(address(r), 1 ether);
        vm.expectRevert(abi.encodeWithSelector(IERC721Errors.ERC721InvalidReceiver.selector, address(r)));
        r.doMint{value: FEE}(address(nft), URI);
        assertEq(nft.totalMinted(), 0);
        assertEq(treasury.balance, 0);
    }

    // ---------------- setMintFee ----------------

    function test_SetMintFee_Owner() public {
        vm.prank(owner);
        nft.setMintFee(2 ether);
        assertEq(nft.mintFee(), 2 ether);
    }

    function test_SetMintFee_EmitsEvent() public {
        vm.expectEmit(false, false, false, true, address(nft));
        emit MintFeeUpdated(FEE, 5 ether);
        vm.prank(owner);
        nft.setMintFee(5 ether);
    }

    function test_SetMintFee_NewFeeAppliesToMint() public {
        vm.prank(owner);
        nft.setMintFee(1 ether);
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(PixelMintNFT.WrongFee.selector, 1 ether, FEE));
        nft.mint{value: FEE}(URI);
        vm.prank(alice);
        nft.mint{value: 1 ether}(URI);
        assertEq(treasury.balance, 1 ether);
    }

    function test_SetMintFee_RevertsForNonOwner() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, alice));
        nft.setMintFee(1);
    }

    // ---------------- setTreasury ----------------

    function test_SetTreasury_Owner() public {
        vm.prank(owner);
        nft.setTreasury(bob);
        assertEq(nft.treasury(), bob);
    }

    function test_SetTreasury_EmitsEvent() public {
        vm.expectEmit(true, true, false, false, address(nft));
        emit TreasuryUpdated(treasury, bob);
        vm.prank(owner);
        nft.setTreasury(bob);
    }

    function test_SetTreasury_NewTreasuryGetsFees() public {
        vm.prank(owner);
        nft.setTreasury(bob);
        uint256 bBefore = bob.balance;
        uint256 tBefore = treasury.balance;
        vm.prank(alice);
        nft.mint{value: FEE}(URI);
        assertEq(bob.balance, bBefore + FEE);
        assertEq(treasury.balance, tBefore);
    }

    function test_SetTreasury_RevertsOnZero() public {
        vm.prank(owner);
        vm.expectRevert(PixelMintNFT.ZeroTreasury.selector);
        nft.setTreasury(address(0));
        assertEq(nft.treasury(), treasury);
    }

    function test_SetTreasury_RevertsForNonOwner() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, alice));
        nft.setTreasury(bob);
    }

    function test_SetTreasury_NonOwnerCheckedBeforeZero() public {
        vm.prank(alice);
        vm.expectRevert(abi.encodeWithSelector(Ownable.OwnableUnauthorizedAccount.selector, alice));
        nft.setTreasury(address(0));
    }

    // ---------------- misc ----------------

    function test_PlainNativeTransferToNftReverts() public {
        vm.prank(alice);
        (bool ok,) = address(nft).call{value: 1}("");
        assertFalse(ok);
    }
}
