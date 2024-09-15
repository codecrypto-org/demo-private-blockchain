"use client";
import React, { useEffect, useState } from "react";
import { useAccount } from "@/components/useAccount";
import { getAccountMovements } from "@/lib/cripto";
import { AlertDialog, AlertDialogTitle, AlertDialogContent, AlertDialogHeader, AlertDialogFooter } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { XMarkIcon } from '@heroicons/react/24/solid';

function Movements() {
  const { account } = useAccount();
  const [movements, setMovements] = useState([]);
  const [selectedMovement, setSelectedMovement] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const fetchMovements = async () => {
      const movements = await getAccountMovements(account.address as string);
      setMovements(movements.sort((a: any, b: any) => b.timestamp - a.timestamp));
    };
    fetchMovements();
  }, [account.address]);

  const handleMovementClick = (movement: any) => {
    setSelectedMovement(movement);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setSelectedMovement(null);
  };

  return (
    <div className="flex flex-col h-full w-full items-center justify-center">
        <CardContent className="w-full">
    <div className="space-y-4">
      <h1 className="text-l font-bold text-gray-800"></h1>
      {movements.length > 0 ? (
        movements.map((movement: any, index: number) => {
          const fullAccount = movement.fromAccount || movement.toAccount || account.address;
          const trimmedAccount =
            typeof fullAccount === "string" && fullAccount !== "Unknown Account"
              ? `${fullAccount.slice(0, 6)}...${fullAccount.slice(-4)}`
              : fullAccount;
          const date = new Date(movement.timestamp).toLocaleString();

          return (
            <div
              key={index}
              onClick={() => handleMovementClick(movement)}
              className="group relative bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer flex justify-between items-center"
            >
              {/* Aligning the type and date in one line */}
              <div className="flex items-center">
                <span className="uppercase text-lg font-semibold text-gray-900">{movement.type}</span>
                <span className="text-sm text-gray-600 ml-4">{date}</span> {/* Adjusted margin */}
              </div>

              {/* Display the account */}
              <div className="text-sm text-gray-500 ml-9">
                <span>{trimmedAccount}</span>
              </div>

              {/* Display the amount */}
              <div className="text-sm w-full text-gray-900 font-semibold ml-4 text-right">
                {movement.amount} ETH
              </div>
            </div>
          );
        })
      ) : (
        <div className="group relative bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer flex justify-between items-center">
          No movements found.
        </div>
      )}
    </div>
  </CardContent>

      {/* Movement Details Dialog */}
      {selectedMovement && (
        <AlertDialog open={dialogOpen} onOpenChange={closeDialog}>
        <AlertDialogContent className="bg-white rounded-lg p-6 shadow-lg text-gray-800 max-w-lg w-full">
          <AlertDialogHeader>
            <AlertDialogTitle className="uppercase text-2xl font-extrabold">Movement Details</AlertDialogTitle>
          </AlertDialogHeader>
      
          <div className="space-y-4">
            <p><strong>Type:</strong> {selectedMovement.type}</p>
            <p><strong>Date:</strong> {new Date(selectedMovement.timestamp).toLocaleString()}</p>
            <p><strong>From Account:</strong> {selectedMovement.fromAccount}</p>
            <p><strong>To Account:</strong> {selectedMovement.toAccount}</p>
            <p><strong>Amount:</strong> {selectedMovement.amount} ETH</p>
            <p><strong>Balance:</strong> {selectedMovement.balance} ETH</p>
      
            {/* Signature with word-wrap and word-break to avoid overflow */}
            <p><strong>Signature:</strong> 
              <span className="break-all">{selectedMovement.signature}</span>
            </p>
          </div>
      
          {/* Centered and larger Close button */}
          <AlertDialogFooter className="flex justify-center mt-6">
            <Button 
              className="uppercase bg-brandGreen text-white px-6 py-3 w-full max-w-xs rounded-full shadow-md hover:bg-red-500 transition-all text-lg font-bold"
              onClick={closeDialog}
            >
              <XMarkIcon className="size-7 text-white mr-2" />
              Close
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      
      
      )}
    </div>
  );
}

export default Movements;
