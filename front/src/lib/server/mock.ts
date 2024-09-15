"use server";
import { ethers } from "ethers";

// Simulate account verification
export async function verifySignature(signature: string, message: string) {
  const address = ethers.verifyMessage(message, signature);
  return address;
}

// Hardcoded balance retrieval (fake data for development)
export async function getBalance(address: string) {
  try {
    // Instead of fetching, we return a hardcoded value
    console.log(`Fetching balance for address: ${address}`);
    return 12.34; // Hardcoded balance in ETH
  } catch (error) {
    console.error("Error fetching balance:", error);
    return 0;
  }
}

// Hardcoded deposit response
export async function deposit(address: string, amount: number, signature: string) {
  try {
    console.log(`Simulating deposit of ${amount} for address ${address}`);
    return true; // Simulate successful deposit
  } catch (error) {
    console.error("Error making deposit:", error);
    return false;
  }
}

// Hardcoded withdrawal response
export async function withdraw(address: string, amount: number, signature: string) {
  try {
    console.log(`Simulating withdrawal of ${amount} for address ${address}`);
    return true; // Simulate successful withdrawal
  } catch (error) {
    console.error("Error making withdrawal:", error);
    return false;
  }
}

// Hardcoded transfer response
export async function transfer(sender: string, recipient: string, amount: number, signature: string) {
  try {
    console.log(`Simulating transfer of ${amount} from ${sender} to ${recipient}`);
    return true; // Simulate successful transfer
  } catch (error) {
    console.error("Error making transfer:", error);
    return false;
  }
}

// Hardcoded account movements for design purposes
export async function getAccountMovements(accountId: string) {
  console.log(`Fetching movements for account ${accountId}`);
  try {
    // Instead of calling the API, return hardcoded data
    return [
      {
        date: "2024-09-15",
        type: "Deposit",
        account: accountId,
        amount: 5,
        balance: 10,
        signature: "0xabcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
      },
      {
        date: "2024-09-14",
        type: "Withdraw",
        account: accountId,
        amount: -2,
        balance: 8,
        signature: "0x1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef",
      },
      {
        date: "2024-09-13",
        type: "Transfer",
        account: "wallet-prueba01",
        amount: -3,
        balance: 5,
        signature: "0x7890abcdef1234567890abcdef1234567890abcdef1234567890abcdef123456",
      },
    ];
  } catch (error) {
    console.error("Error fetching account movements:", error);
    return null;
  }
}
