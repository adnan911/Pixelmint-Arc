import { isAddress } from "viem";
import { createConfig, http } from "wagmi";
import { injected } from "wagmi/connectors";
import { arc, arcTestnet } from "viem/chains";

/**
 * Arc: native gas is USDC (18-decimal native view, 6-decimal ERC-20 view).
 * Testnet is the default. Set VITE_ARC_NETWORK=mainnet (and VITE_NFT_CONTRACT_ADDRESS_MAINNET)
 * to point the app at Arc mainnet.
 */
export const IS_MAINNET = import.meta.env.VITE_ARC_NETWORK === "mainnet";

export const ARC_CHAIN = IS_MAINNET ? arc : arcTestnet;
export const ARC_CHAIN_ID = ARC_CHAIN.id;
export const ARC_LABEL = IS_MAINNET ? "Arc Mainnet" : "Arc Testnet";
export const ARC_RPC_URL = IS_MAINNET ? "https://rpc.mainnet.arc.io" : "https://rpc.testnet.arc.io";
export const ARC_EXPLORER_URL = IS_MAINNET ? "https://explorer.arc.io" : "https://explorer.testnet.arc.io";

/** Shown in the UI. The contract's own mintFee() is what is actually charged. */
export const MINT_FEE_LABEL = "0.1 USDC";

const MAINNET_NFT_CONTRACT_FALLBACK = "0xbed55fed2478cf5e715669a306804de6f53112a9" as const;
const rawAddress = (
  IS_MAINNET
    ? import.meta.env.VITE_NFT_CONTRACT_ADDRESS_MAINNET
    : import.meta.env.VITE_NFT_CONTRACT_ADDRESS
)
  ?.trim()
  .replace(/^['"]|['"]$/g, "");
export const NFT_CONTRACT_ADDRESS = (
  rawAddress && isAddress(rawAddress)
    ? rawAddress
    : IS_MAINNET
      ? MAINNET_NFT_CONTRACT_FALLBACK
      : ""
) as `0x${string}` | "";

export const wagmiConfig = IS_MAINNET
  ? createConfig({
      chains: [arc],
      connectors: [injected()],
      transports: { [arc.id]: http(ARC_RPC_URL) },
    })
  : createConfig({
      chains: [arcTestnet],
      connectors: [injected()],
      transports: { [arcTestnet.id]: http(ARC_RPC_URL) },
    });

export function txUrl(hash: string) {
  return `${ARC_EXPLORER_URL}/tx/${hash}`;
}
