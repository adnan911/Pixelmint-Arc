// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IPixelMintLike {
    function mint(string calldata uri) external payable returns (uint256);
}

/// Treasury that accepts native value.
contract AcceptingTreasury {
    receive() external payable {}
}

/// Treasury with no receive/fallback -> plain value call fails.
contract NoReceiveTreasury {}

/// Treasury that always reverts on receive.
contract RevertingTreasury {
    receive() external payable {
        revert("no thanks");
    }
}

/// Treasury that tries to re-enter mint() when paid.
contract ReentrantTreasury {
    IPixelMintLike public target;
    bool public attempted;
    bool public reentrySucceeded;

    constructor(address target_) {
        target = IPixelMintLike(target_);
    }

    receive() external payable {
        attempted = true;
        try target.mint{value: msg.value}("ipfs://re") returns (uint256) {
            reentrySucceeded = true;
        } catch {}
    }
}

/// Valid ERC721 receiver that can also call mint.
contract GoodReceiver {
    function onERC721Received(address, address, uint256, bytes calldata) external pure returns (bytes4) {
        return 0x150b7a02;
    }

    function doMint(address nft, string calldata uri) external payable returns (uint256) {
        return IPixelMintLike(nft).mint{value: msg.value}(uri);
    }
}

/// Receiver whose hook reverts with a reason.
contract RevertingReceiver {
    function onERC721Received(address, address, uint256, bytes calldata) external pure returns (bytes4) {
        revert("receiver says no");
    }

    function doMint(address nft, string calldata uri) external payable returns (uint256) {
        return IPixelMintLike(nft).mint{value: msg.value}(uri);
    }
}

/// Receiver returning the wrong selector.
contract WrongSelectorReceiver {
    function onERC721Received(address, address, uint256, bytes calldata) external pure returns (bytes4) {
        return 0xdeadbeef;
    }

    function doMint(address nft, string calldata uri) external payable returns (uint256) {
        return IPixelMintLike(nft).mint{value: msg.value}(uri);
    }
}

/// Contract without onERC721Received at all (only a mint caller).
contract NoHookCaller {
    function doMint(address nft, string calldata uri) external payable returns (uint256) {
        return IPixelMintLike(nft).mint{value: msg.value}(uri);
    }
}
