"use client";

import { Button } from "@/components/ui/button";
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/solid'
import { CardHeader, CardFooter, CardContent } from "@/components/ui/card";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect } from "react";
import { useState } from "react";

export default function Home() {
  const [wallets, setWallets] = useState<any>([]);
  const router = useRouter();
  useEffect(() => {
    const walletKeys = Object.keys((window as any).localStorage).filter((key) =>
      key.startsWith("wallet")
    );
    walletKeys.sort();
    setWallets(walletKeys);
    console.log("Wallet Keys:", walletKeys);
  }, []);

  // async function handleSignMessage() {
  //   const signature = await signMessage("hello");
  //   const address = await verifySignature(signature, "hello");
  //   console.log(address);
  // }
  // async function handleChangeWallet() {
  //   setAccount(null);
  // }

  function getAddress(key: string) {
    const wallet = JSON.parse(
      (window as any).localStorage.getItem(key) || "{}"
    );
    return wallet.address || "Unknown Address";
  }

  return (
    <div className="flex flex-col h-full flex-grow">
      {/* Card Header */}
      <CardHeader className="text-brandGreen text-2xl font-extrabold uppercase mb-4">
        Your Wallets
      </CardHeader>

      <CardContent className="flex-grow">
  <div className="space-y-4">
    {wallets.length > 0 ? (
      wallets.map((key: string) => {
        const fullAddress = getAddress(key);
        const trimmedAddress = `${fullAddress.slice(0, 6)}...${fullAddress.slice(-4)}`;

        return (
          <div
            key={key}
            className="group relative bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer flex justify-between items-center"
          >
            <Link href={`/${key}/login`} passHref> {/* Ensuring proper Next.js Link behavior */}
              <a className="flex justify-between items-center w-full"> {/* The `a` tag wraps the whole content */}
                {/* Wallet Icon and Name */}
                <div className="flex items-center text-lg font-semibold text-gray-900">
                  {/* SVG Wallet Icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-6 h-6 text-gray-400 mr-2"
                  >
                    <path d="M2.273 5.625A4.483 4.483 0 0 1 5.25 4.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 3H5.25a3 3 0 0 0-2.977 2.625ZM2.273 8.625A4.483 4.483 0 0 1 5.25 7.5h13.5c1.141 0 2.183.425 2.977 1.125A3 3 0 0 0 18.75 6H5.25a3 3 0 0 0-2.977 2.625ZM5.25 9a3 3 0 0 0-3 3v6a3 3 0 0 0 3 3h13.5a3 3 0 0 0 3-3v-6a3 3 0 0 0-3-3H15a.75.75 0 0 0-.75.75 2.25 2.25 0 0 1-4.5 0A.75.75 0 0 0 9 9H5.25Z" />
                  </svg>
                  {/* Wallet Name */}
                  <span className="text-sm">{key}</span>
                </div>

                {/* Wallet Address (partially visible) */}
                <div className="text-sm text-gray-500 ml-9">
                  <span className="group-hover:hidden">{trimmedAddress}</span>
                  <span className="hidden group-hover:inline">{fullAddress}</span>
                </div>
              </a>
            </Link>
          </div>
        );
      })
    ) : (
      <div className="text-center text-sm text-gray-500">
        No wallets found. Please add a wallet.
      </div>
    )}
  </div>
</CardContent>


      <CardFooter className="flex justify-center gap-4 mt-6">
        <Button
          onClick={() => router.push("/addWallet")}
          className="bg-brandBlue uppercase text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-brandGreen transition-all w-full max-w-xs"
        >
          <PlusIcon className="size-7 text-white mr-2" />
          New Wallet
        </Button>
        <Button
          onClick={() => {
            const walletKeys = Object.keys(localStorage).filter((key) =>
              key.startsWith("wallet")
            );
            walletKeys.forEach((key) => localStorage.removeItem(key));
            setWallets([]);
          }}
          className="uppercase bg-gray-400 text-white font-semibold px-6 py-2 rounded-full shadow-md hover:bg-red-500 transition-all w-full max-w-xs"
        >
          <XMarkIcon className="size-7 text-white mr-2" />
          Delete All
        </Button>
      </CardFooter>
    </div>
  );
}
