"use client";
import React from "react";
import { useAccount } from "@/components/useAccount";
import { getBalance } from "@/lib/cripto";
import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowPathIcon } from '@heroicons/react/24/outline';
import DisplayWallet from "@/components/DisplayWallet";
import Link from "next/link";

function Dashboard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { account } = useAccount();
  const params = useParams();
  const [balance, setBalance] = useState(0);

  if (!account) {
    router.push("/");
  }

  useEffect(() => {
    if (account) {
      getBalance(account.address).then((dato) => {
        setBalance(dato);
      });
    }
    router.push(`/${params.id}/dashboard/movements`);
  }, [account, account?.address, params.id, router]);

  const fetchBalance = useCallback(() => {
    if (account?.address) {
      getBalance(account.address).then((balance) => {
        setBalance(balance);
      });
    }
  }, [account?.address]);

  useEffect(() => {
    if (account) {
      router.push(`/${params.id}/dashboard/movements`);
    }
  }, [account, params.id, router]);

  const trimmedAddress = (address: string) =>
    `${address.slice(0, 6)}...${address.slice(-4)}`;

  const handleWalletChange = (walletAddress: string) => {
    router.push(`/${walletAddress}/login`);
  };

  return (
    <div className="container mx-auto p-6 pb-10"> {/* Increased bottom padding to 10 */}
  {/* Wallet and Dropdown Menu */}
  <div className="flex justify-between items-center mb-6">
    {/* Balance display */}
    <div className="flex flex-col items-center text-gray-900">
      <span className="text-4xl font-bold">{balance} ETH</span>
    </div>

    <DisplayWallet />
  </div>

  {/* Refresh Balance Button */}
  <Button
    variant="ghost"
    className="text-gray-600 flex items-center space-x-2 hover:text-gray-800 transition"
    onClick={fetchBalance}
  >
    <ArrowPathIcon className="w-5 h-5" />
    <span>Refresh Balance</span>
  </Button>

  {/* Navigation Buttons */}
  <div className="mt-6 flex justify-center space-x-4">
  {[
    { name: "Movements", path: "movements" },
    { name: "Deposit", path: "deposit" },
    { name: "Withdraw", path: "withdraw" },
    { name: "Transfer", path: "transfer" },
  ].map((item) => (
    <Link href={`/${params.id}/dashboard/${item.path}`} key={item.path} className="w-full max-w-xs">
      <Button
        variant="outline"
        className={`w-full px-6 py-3 text-base font-medium border-gray-300 text-gray-800 hover:bg-brandGreen hover:text-white rounded-full transition-all`}
      >
        {item.name}
      </Button>
    </Link>
  ))}
</div>


  {/* Main Content Section */}
  <Card className="mt-6 bg-white border border-gray-200 shadow-sm rounded-lg">
    <CardContent className="p-6">
      {children}
    </CardContent>
  </Card>
</div>
  );
}

export default Dashboard;