import { useEffect, useState } from "react";
import { algodClient } from "../algorand";

export default function Balance({ address }) {
  const [balance, setBalance] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBalance = async () => {
      try {
        if (!address) return;

        const info = await algodClient
          .accountInformation(address)
          .do();

        // FIX: Convert BigInt safely
        const microAlgos = Number(info.amount);
        const algoBalance = microAlgos / 1_000_000;

        setBalance(algoBalance);
        setError("");
      } catch (err) {
        console.error("Full balance error:", err);
        setError("Failed to fetch balance");
      }
    };

    loadBalance();
  }, [address]);

  if (!address) return <p>Connect wallet</p>;

  if (error) return <p style={{ color: "red" }}>{error}</p>;

  if (balance === null) return <p>Loading balance...</p>;

  return (
    <div>
      <h3>Balance</h3>
      <p style={{ fontSize: "22px", color: "#00ffcc" }}>
        {balance.toFixed(6)} ALGO
      </p>
    </div>
  );
}
