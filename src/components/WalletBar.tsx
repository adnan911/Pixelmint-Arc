import { useAccount, useConnect, useDisconnect, useSwitchChain } from "wagmi";
import { Button } from "@/components/ui/button";
import { Wallet } from "lucide-react";
import { ARC_CHAIN, ARC_CHAIN_ID } from "@/config/chain";

function short(addr: string) {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`;
}

const buttonClass = "font-retro pixel-button bg-primary text-primary-foreground hover:bg-primary/90";

export function WalletBar() {
  const { address, isConnected, chainId } = useAccount();
  const { connectors, connect, isPending, error } = useConnect();
  const { disconnect } = useDisconnect();
  const { switchChain, isPending: switching } = useSwitchChain();

  if (isConnected && address) {
    if (chainId !== ARC_CHAIN_ID) {
      return (
        <Button
          onClick={() => switchChain({ chainId: ARC_CHAIN_ID })}
          disabled={switching}
          className={buttonClass}
        >
          {switching ? "Switching…" : `Switch to ${ARC_CHAIN.name}`}
        </Button>
      );
    }
    return (
      <Button
        onClick={() => disconnect()}
        title="Disconnect wallet"
        className={buttonClass}
      >
        <Wallet className="mr-2 h-4 w-4" />
        {short(address)}
      </Button>
    );
  }

  const injectedConnector = connectors[0];
  return (
    <Button
      onClick={() => injectedConnector && connect({ connector: injectedConnector, chainId: ARC_CHAIN_ID })}
      disabled={isPending || !injectedConnector}
      title={error ? error.message : "Connect a browser wallet such as MetaMask"}
      className={buttonClass}
    >
      <Wallet className="mr-2 h-4 w-4" />
      {isPending ? "Connecting…" : "Connect Wallet"}
    </Button>
  );
}
