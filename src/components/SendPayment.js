import { useState } from "react";
import algosdk from "algosdk";
import { algodClient } from "../algorand";
import { peraWallet } from "../wallet";

export default function SendPayment({ sender }) {
  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const waitForConfirmation = async (txId) => {
    let lastRound = (await algodClient.status().do())["last-round"];

    while (true) {
      const pendingInfo = await algodClient
        .pendingTransactionInformation(txId)
        .do();

      if (
        pendingInfo["confirmed-round"] &&
        pendingInfo["confirmed-round"] > 0
      ) {
        return pendingInfo;
      }

      lastRound++;
      await algodClient.statusAfterBlock(lastRound).do();
    }
  };

  const send = async () => {
    try {
      if (!sender) return alert("Connect wallet first");
      if (!receiver || !amount) return alert("Enter receiver and amount");

      if (!algosdk.isValidAddress(receiver)) {
        return alert("Invalid Algorand address");
      }

      setLoading(true);

      const params = await algodClient.getTransactionParams().do();

      const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
        from: sender,
        to: receiver,
        amount: Math.floor(Number(amount) * 1_000_000),
        suggestedParams: params,
      });

      const txnToSign = [{ txn, signers: [sender] }];

      const signedTxn = await peraWallet.signTransaction(txnToSign);

      const { txId } = await algodClient
        .sendRawTransaction(signedTxn)
        .do();

      await waitForConfirmation(txId);

      alert("✅ Payment confirmed on blockchain!");

      setReceiver("");
      setAmount("");
    } catch (err) {
      console.error("Transaction error:", err);
      alert("❌ Transaction failed. Check console.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Send Payment</h3>

      <input
        placeholder="Receiver address"
        value={receiver}
        onChange={(e) => setReceiver(e.target.value)}
      />

      <input
        placeholder="Amount (ALGO)"
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={send} disabled={loading}>
        {loading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}
