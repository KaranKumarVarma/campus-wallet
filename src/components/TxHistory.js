import { useEffect, useState } from "react";
import { indexerClient } from "../algorand";

export default function TxHistory({ address }) {
  const [txns, setTxns] = useState([]);

  useEffect(() => {
    if (!address) return;

    async function loadTxns() {
      const res = await indexerClient
        .searchForTransactions()
        .address(address)
        .limit(5)
        .do();

      setTxns(res.transactions || []);
    }

    loadTxns();
  }, [address]);

  return (
    <div>
      <h3>Recent Transactions</h3>

      {txns.map((tx) => (
        <div key={tx.id}>
          <p>ID: {tx.id}</p>

          <p>
            Amount:{" "}
            {(tx["payment-transaction"]?.amount || 0) / 1_000_000} ALGO
          </p>

          <hr />
        </div>
      ))}
    </div>
  );
}
