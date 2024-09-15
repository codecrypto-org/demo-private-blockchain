"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form } from "@/components/ui/form";
import { withdraw } from "@/lib/cripto";
import { useAccount } from "@/components/useAccount";
import { useRouter } from "next/navigation";
import { CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { useParams } from "next/navigation";
import { BanknotesIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

function Withdraw() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [amount, setAmount] = useState(0);
  const { account, signMessage } = useAccount();
  const onSubmit = async (data: any) => {
    setLoading(true);
    console.log(data);
    try {
      const signature = await signMessage({
        amount: data.amount,
        address: account.address.toLowerCase(),
      });
      await withdraw(account.address, data.amount, signature);
      router.push(`/${params.id}/dashboard/movements`);
    } catch (error) {
      console.error("Error during deposit:", error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex flex-col h-full flex-grow items-center justify-center">
      {/* Card Header */}
      {/* <CardHeader className="text-brandGreen text-3xl font-bold uppercase mb-4">
          Withdraw
        </CardHeader> */}

      <CardContent className="w-full flex-grow flex flex-col items-center justify-center">
        <form
          id="withdraw-form"
          className="w-full max-w-md space-y-6"
          onSubmit={handleSubmit(onSubmit)}
        >
          {/* Amount Input */}
          <div className="flex flex-col space-y-2">
            <label className="text-gray-800 font-semibold text-m">Amount</label>{" "}
            {/* Consistent label */}
            <Input
              type="number"
              {...register("amount", { required: true, min: 1 })}
              placeholder="Enter withdrawal amount"
              className="w-full h-12 px-4 text-m border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:border-white focus:ring-2 focus:ring-brandGreen transition-all"
            />
            {errors.amount && (
              <span className="text-red-500 text-m">
                Please enter a valid amount
              </span>
            )}
          </div>

          {/* Hidden Submit Button */}
          <button type="submit" style={{ display: "none" }} />
        </form>
      </CardContent>

      {/* Card Footer with Buttons */}
      <CardFooter className="flex flex-col gap-4 mt-6 w-full max-w-md">
        {/* Submit Button */}
        <Button
          className="bg-brandBlue text-white font-semibold uppercase px-6 py-2 rounded-full shadow-md hover:bg-brandGreen hover:shadow-lg transition-all w-full"
          onClick={() =>
            document.getElementById("withdraw-form")?.requestSubmit()
          }
          disabled={loading} // Disable when loading
        >
          {loading ? (
            <>
              <ArrowPathIcon className="w-6 h-6 text-white mr-2 animate-spin" />{" "}
              {/* Spinner icon during loading */}
              Please wait
            </>
          ) : (
            <>
              <BanknotesIcon className="w-6 h-6 text-white mr-2" />{" "}
              {/* Regular icon */}
              Withdraw
            </>
          )}
        </Button>
      </CardFooter>
    </div>
  );
}

export default Withdraw;
