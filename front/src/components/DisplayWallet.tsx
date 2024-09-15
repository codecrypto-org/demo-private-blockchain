import { useEffect, useState } from "react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { WalletIcon } from '@heroicons/react/24/solid';
import { useRouter } from "next/navigation";
import { useAccount } from "@/components/useAccount";

interface Wallet {
  name: string;
  address: string;
}

export function DisplayWallet({ currentAddress }: { currentAddress: string }) { // Accept current wallet from Dashboard
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const router = useRouter();

  useEffect(() => {
    const walletKeys = Object.keys(localStorage).filter(key => key.startsWith('wallet'));
    const walletData = walletKeys.map(key => {
      const wallet = JSON.parse(localStorage.getItem(key) || '{}');
      return {
        name: key,
        address: wallet.address || 'N/A',
      };
    });
    
    // Filter out the currently logged-in wallet
    const filteredWallets = walletData.filter(wallet => wallet.address !== currentAddress);
    setWallets(filteredWallets);
  }, [currentAddress]); // Only update when currentAddress changes

  const handleWalletSelect = (walletName: string) => {
    router.push(`/${walletName}/login`);
  };

  const trimmedAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button className="bg-gray-100 text-gray-800 flex items-center space-x-2">
          <WalletIcon className="w-5 h-5 text-gray-800" />
          <span>Select Wallet</span>
          <ChevronDownIcon className="w-5 h-5" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="bg-white shadow-lg">
        {wallets.length > 0 ? (
          wallets.map(wallet => (
            <DropdownMenuItem
              key={wallet.name}
              onClick={() => handleWalletSelect(wallet.name)}
              className="flex justify-between items-center w-full"
            >
              
              <span className="text-base font-medium text-gray-700">{wallet.name.replace('wallet-', '')}</span>
              <span className="text-sm text-gray-500 ml-4">
                {trimmedAddress(wallet.address)}
              </span>
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuItem>
            <span>No wallets found</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default DisplayWallet;