import { parseEventLogs } from "viem";
import {
  getAccount,
  readContract,
  switchChain,
  waitForTransactionReceipt,
  writeContract,
} from "wagmi/actions";
import { ARC_CHAIN_ID, IS_MAINNET, NFT_CONTRACT_ADDRESS, wagmiConfig } from "@/config/chain";
import { pixelMintAbi } from "@/lib/pixelMintAbi";

type UploadResp = { ipfsUrl: string; cid?: string; gatewayUrl?: string };

async function uploadToPinata(fileBase64: string, fileName: string, contentType: string) {
  const r = await fetch("/api/upload-to-pinata", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fileBase64, fileName, contentType }),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j?.error || "Pinata upload failed");
  return j as UploadResp;
}

/** Turns wallet and RPC errors into short messages for the UI. */
export function parseMintError(error: unknown): string {
  const msg = (error instanceof Error ? error.message : String(error)).toLowerCase();
  if (msg.includes("user rejected") || msg.includes("user denied")) return "Transaction cancelled.";
  if (msg.includes("insufficient funds") || msg.includes("exceeds balance"))
    return IS_MAINNET
      ? "Not enough USDC for the mint fee plus gas."
      : "Not enough USDC for the mint fee plus gas. Use Get test USDC to top up.";
  if (msg.includes("wrongfee")) return "The mint fee changed. Please try again.";
  if (msg.includes("pinata") || msg.includes("upload")) return "Image upload failed. Please try again.";
  if (error instanceof Error && error.message) return error.message.split("\n")[0];
  return "Something went wrong. Please try again.";
}

export async function mintPixelNft(params: {
  name: string;
  description: string;
  imagePngBase64: string; // WITHOUT "data:image/png;base64,"
  attributes?: Array<{ trait_type: string; value: string }>;
}) {
  if (!NFT_CONTRACT_ADDRESS) {
    throw new Error("NFT contract address is not configured (VITE_NFT_CONTRACT_ADDRESS).");
  }
  const { address, chainId } = getAccount(wagmiConfig);
  if (!address) throw new Error("Connect your wallet to mint.");
  if (chainId !== ARC_CHAIN_ID) await switchChain(wagmiConfig, { chainId: ARC_CHAIN_ID });

  // 1) Upload PNG, then metadata JSON, to Pinata (IPFS)
  const img = await uploadToPinata(params.imagePngBase64, `pixelmint-${Date.now()}.png`, "image/png");
  const metadata = {
    name: params.name,
    description: params.description,
    image: img.ipfsUrl,
    attributes: params.attributes ?? [],
  };
  const metaBase64 = btoa(unescape(encodeURIComponent(JSON.stringify(metadata))));
  const meta = await uploadToPinata(metaBase64, `pixelmint-${Date.now()}.json`, "application/json");

  // 2) Read the fee from the contract (native USDC, 18 decimals) and mint
  const fee = await readContract(wagmiConfig, {
    address: NFT_CONTRACT_ADDRESS,
    abi: pixelMintAbi,
    functionName: "mintFee",
    chainId: ARC_CHAIN_ID,
  });

  const hash = await writeContract(wagmiConfig, {
    address: NFT_CONTRACT_ADDRESS,
    abi: pixelMintAbi,
    functionName: "mint",
    args: [meta.ipfsUrl],
    value: fee,
    chainId: ARC_CHAIN_ID,
  });

  const receipt = await waitForTransactionReceipt(wagmiConfig, { hash, chainId: ARC_CHAIN_ID });
  if (receipt.status !== "success") throw new Error("Mint transaction reverted.");

  const [minted] = parseEventLogs({ abi: pixelMintAbi, eventName: "PixelMinted", logs: receipt.logs });

  return {
    txHash: hash,
    tokenId: minted?.args.tokenId?.toString(),
    imageIpfs: img.ipfsUrl,
    metadataIpfs: meta.ipfsUrl,
  };
}
