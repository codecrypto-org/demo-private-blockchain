"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useParams } from "next/navigation";
import { useAccount } from "@/components/useAccount";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowUturnLeftIcon, UserIcon } from '@heroicons/react/24/outline';
import { CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { WalletIcon } from '@heroicons/react/24/solid';
function Login() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [error, setError] = useState(false);
  const params = useParams();
  const { getWallet, setAccount } = useAccount();
  const onSubmit = async (data: any) => {
    try {
      const wallet = await getWallet(params.id as string, data.password);
      setAccount(wallet);
    router.push(`/${params.id}/dashboard`);
    } catch (error) {
      setError(true);
    }
  };

  return (
    <div className="flex flex-col h-full flex-grow items-center justify-center">
      {/* Card Header */}
      <CardHeader className="text-brandGreen text-3xl font-extrabold uppercase mb-4">
        Login
      </CardHeader>
      <div className="flex items-center space-x-2 text-lg font-semibold text-gray-800">
      <WalletIcon className="w-6 h-6 text-gray-800" /> {/* Corrected icon size */}
      <span>{params.id}</span>
    </div>

      {/* Card Content */}
      <CardContent className="w-full flex-grow flex flex-col items-center justify-center">
        <form className="w-full max-w-md space-y-6" onSubmit={handleSubmit(onSubmit)}>

          {/* Password Input */}
          <div className="flex flex-col space-y-2">
            <label className="text-gray-800 font-semibold text-m">Password</label> {/* Clean and modern label */}
            <Input
              type="password"
              {...register("password", { required: true })}
              placeholder="Enter your password"
              className="w-full h-12 px-4 text-m border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-white focus:ring-2 focus:ring-brandGreen transition-all"
            />
            {errors.password && (
              <span className="text-red-500 text-m">Password is required</span>
            )}
          </div>

          {/* Error message */}
          {error && <p className="text-red-500 text-m">Invalid password</p>}

          {/* Hidden Submit Button */}
          <button type="submit" style={{ display: 'none' }} />
        </form>
      </CardContent>

      {/* Card Footer */}
      <CardFooter className="flex flex-col gap-4 mt-6 w-full max-w-md">
        <Button
          className="bg-brandBlue text-white font-semibold uppercase px-6 py-2 rounded-full shadow-md hover:bg-brandGreen hover:shadow-lg transition-all w-full"
          type="submit"
          onClick={() => document.querySelector('form')?.requestSubmit()}
        >
          {/* Reusing Icon */}
          <UserIcon className="w-6 h-6 text-white mr-2" />
          Login
        </Button>

        <Button
          className="bg-gray-400 text-white font-semibold uppercase px-6 py-2 rounded-full shadow-md hover:bg-gray-500 transition-all w-full"
          onClick={() => router.push('/')}
        >
          <ArrowUturnLeftIcon className="w-6 h-6 text-white mr-2" />
          Back to Wallets
        </Button>
      </CardFooter>
    </div>
  );
}

export default Login;
