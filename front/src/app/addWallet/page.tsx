'use client'

import React from "react";
import { WalletIcon, ArrowUturnLeftIcon } from '@heroicons/react/24/outline';
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAccount } from "@/components/useAccount";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CardHeader, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
function AddWallet() {
  const { generateWallet } = useAccount();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: any) => {
    await generateWallet(data.walletName, data.password);
    // Import the useRouter hook from Next.js
    

    // After generating the wallet, redirect to the home page
    router.push('/');
  };

  return (
    <div className="flex flex-col h-full flex-grow items-center justify-center">
      {/* Card Header */}
      <CardHeader className="text-brandGreen text-3xl font-extrabold uppercase mb-4">
        New Wallet
      </CardHeader>

      <CardContent className="w-full flex-grow flex flex-col items-center justify-center">
  <form id="add-wallet-form" className="w-full max-w-md space-y-6" onSubmit={handleSubmit(onSubmit)}>
    
    {/* Wallet Name Input */}
    <div className="flex flex-col space-y-2">
      <label className="text-gray-800 font-semibold text-m">Wallet Name</label> {/* Clean and modern label */}
      <Input
        {...register("walletName", { required: true })}
        placeholder="Name your wallet"
        className="w-full h-12 px-4 text-m border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-white focus:ring-2 focus:ring-brandGreen transition-all"
      />
      {errors.walletName && (
        <span className="text-red-500 text-m">Please provide a wallet name</span>
      )}
    </div>

    {/* Password Input */}
    <div className="flex flex-col space-y-2">
      <label className="text-gray-800 font-semibold text-m">Password</label> {/* Clean and modern label */}
      <Input
        type="password"
        {...register("password", { required: true })}
        placeholder="Create a secure password"
        className="w-full h-12 px-4 text-m border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-white focus:ring-2 focus:ring-brandGreen transition-all"
      />
      {errors.password && (
        <span className="text-red-500 text-m">Password is required</span>
      )}
    </div>

    {/* Hidden Submit Button */}
    <button type="submit" style={{ display: 'none' }} />
  </form>
</CardContent>

<CardFooter className="flex flex-col gap-4 mt-6 w-full max-w-md">
  <Button
    className="bg-brandBlue text-white font-semibold uppercase px-6 py-2 rounded-full shadow-md hover:bg-brandGreen hover:shadow-lg transition-all w-full"
    onClick={() => document.getElementById('add-wallet-form')?.requestSubmit()}
  >
    <WalletIcon className="w-6 h-6 text-white mr-2" /> {/* Corrected icon size */}
    Create Wallet
  </Button>
  
  <Button
    className="bg-gray-400 text-white font-semibold uppercase px-6 py-2 rounded-full shadow-md hover:bg-gray-500 transition-all w-full"
    onClick={() => router.push('/')}
  >
    <ArrowUturnLeftIcon className="w-6 h-6 text-white mr-2" /> {/* Corrected icon size */}
    Back to Wallets
  </Button>
</CardFooter>

    </div>
  );
}

export default AddWallet;
