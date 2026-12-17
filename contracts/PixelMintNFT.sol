// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {ERC721Utils} from "@openzeppelin/contracts/token/ERC721/utils/ERC721Utils.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @title PixelMint NFT
/// @notice Pixel-art NFTs with an exact native-USDC mint fee forwarded to a treasury.
/// @dev On Arc Testnet, msg.value represents native USDC in 18-decimal units:
///      0.1 USDC = 100000000000000000. No ERC-20 transfer or approval is used.
///      There is no receive or fallback function. Forced native transfers cannot
///      be prevented by a contract; ordinary mint payments are forwarded atomically.
contract PixelMintNFT is ERC721URIStorage, Ownable, ReentrancyGuard {
    /// @notice The treasury must not be the zero address.
    error ZeroTreasury();
    /// @notice The payment must exactly match the current mint fee.
    error WrongFee(uint256 expected, uint256 sent);
    /// @notice A token URI must contain at least one byte.
    error EmptyTokenURI();
    /// @notice Forwarding the mint payment to the treasury failed.
    error TreasuryTransferFailed();

    /// @notice Emitted after a token is minted and its fee is forwarded.
    event PixelMinted(
        address indexed minter,
        uint256 indexed tokenId,
        string tokenURI,
        uint256 fee
    );
    /// @notice Emitted when the native-USDC mint fee changes.
    event MintFeeUpdated(uint256 previousFee, uint256 newFee);
    /// @notice Emitted when the treasury changes.
    event TreasuryUpdated(address indexed previousTreasury, address indexed newTreasury);

    /// @notice Mint fee in 18-decimal native-USDC units; zero is allowed.
    uint256 public mintFee;
    /// @notice Wallet receiving mint payments.
    address public treasury;
    /// @notice Number of tokens minted; token IDs start at 1.
    uint256 public totalMinted;

    /// @param initialOwner User wallet authorized to configure the fee and treasury.
    /// @param treasury_ Nonzero wallet receiving payments (may equal initialOwner).
    /// @param mintFee_ Fee in 18-decimal native units; 0.1 USDC = 100000000000000000.
    constructor(address initialOwner, address treasury_, uint256 mintFee_)
        ERC721("PixelMint", "PXMINT")
        Ownable(initialOwner)
    {
        if (treasury_ == address(0)) revert ZeroTreasury();
        treasury = treasury_;
        mintFee = mintFee_;
    }

    /// @notice Mint a pixel-art NFT to the caller and forward its fee atomically.
    /// @dev Completes token and URI effects before receiver and treasury callbacks.
    ///      Any callback or payment failure rolls back the entire mint.
    /// @param tokenURI_ Non-empty metadata URI to store for the NFT.
    /// @return tokenId Newly minted sequential ID, starting at 1.
    function mint(string calldata tokenURI_)
        external
        payable
        nonReentrant
        returns (uint256 tokenId)
    {
        uint256 fee = mintFee;
        address recipient = treasury;
        if (msg.value != fee) revert WrongFee(fee, msg.value);
        if (bytes(tokenURI_).length == 0) revert EmptyTokenURI();

        tokenId = ++totalMinted;
        _mint(msg.sender, tokenId);
        _setTokenURI(tokenId, tokenURI_);

        // Equivalent receiver acceptance check to _safeMint, after all effects.
        ERC721Utils.checkOnERC721Received(msg.sender, address(0), msg.sender, tokenId, "");
        (bool success,) = payable(recipient).call{value: fee}("");
        if (!success) revert TreasuryTransferFailed();

        emit PixelMinted(msg.sender, tokenId, tokenURI_, fee);
    }

    /// @notice Set the exact native-USDC payment required for future mints.
    /// @param newFee Fee in 18-decimal native units; 0.1 USDC = 100000000000000000.
    ///               Zero permits free mints.
    function setMintFee(uint256 newFee) external onlyOwner {
        uint256 previousFee = mintFee;
        mintFee = newFee;
        emit MintFeeUpdated(previousFee, newFee);
    }

    /// @notice Set the wallet receiving fees for future mints.
    /// @param newTreasury Nonzero wallet capable of receiving native USDC calls.
    function setTreasury(address newTreasury) external onlyOwner {
        if (newTreasury == address(0)) revert ZeroTreasury();
        address previousTreasury = treasury;
        treasury = newTreasury;
        emit TreasuryUpdated(previousTreasury, newTreasury);
    }
}
