"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deposit } from "@/lib/cripto";
import { useAccount } from "@/components/useAccount";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { InboxArrowDownIcon, ArrowPathIcon } from "@heroicons/react/24/outline";

function Deposit() {
  const router = useRouter();
  const params = useParams();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const { account, signMessage } = useAccount();
  const onSubmit = async (data: any) => {
    setLoading(true); // Set loading state to true when deposit starts
    try {
      const signature = await signMessage({
        amount: data.amount,
        address: account.address.toLowerCase(),
      });
      console.log("signature", signature);
      await deposit(account.address, data.amount, signature);
      router.push(`/${params.id}/dashboard/movements`);
    } catch (error) {
      console.error("Error during deposit:", error);
    } finally {
      setLoading(false); // Set loading state to false when deposit completes
    }
  };
  return (
    <div className="flex flex-col h-full flex-grow items-center justify-center">
      {/* Card Header */}
      {/* <CardHeader className="text-brandGreen text-3xl font-bold uppercase mb-4">
        Deposit
      </CardHeader> */}

      <CardContent className="w-full flex-grow flex flex-col items-center justify-center">
        <form
          id="deposit-form"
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
              placeholder="Enter deposit amount"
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
          disabled={loading} // Disable the button when loading
          className={`bg-brandBlue text-white font-semibold uppercase px-6 py-2 rounded-full shadow-md hover:bg-brandGreen hover:shadow-lg transition-all w-full flex justify-center items-center`}
          onClick={() =>
            !loading && document.getElementById("deposit-form")?.requestSubmit()
          }
        >
          {loading ? (
            <>
              <ArrowPathIcon className="mr-2 h-4 w-4 animate-spin" />
              Please wait
            </>
          ) : (
            <>
              <InboxArrowDownIcon className="w-6 h-6 text-white mr-2" />
              Deposit
            </>
          )}
        </Button>
      </CardFooter>
    </div>
  );
}

export default Deposit;
