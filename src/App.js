import { useState, useEffect } from "react";
import { connectWallet, peraWallet } from "./wallet";
import "./aapp.css";

import Balance from "./components/Balance";
import SendPayment from "./components/SendPayment";
import QRReceive from "./components/QRReceive";
import TxHistory from "./components/TxHistory";

function App() {
  const [address, setAddress] = useState("");
  const [connecting, setConnecting] = useState(false);

  // ✅ AUTO RECONNECT (does NOT change layout)
  useEffect(() => {
    const reconnect = async () => {
      try {
        const accounts = await peraWallet.reconnectSession();
        if (accounts.length) {
          setAddress(accounts[0]);
        }
      } catch (err) {
        console.log("No active session");
      }
    };

    reconnect();
  }, []);

  const handleConnect = async () => {
    try {
      setConnecting(true);
      const acc = await connectWallet();
      setAddress(acc);
    } catch (err) {
      console.log("Wallet connection cancelled");
    } finally {
      setConnecting(false);
    }
  };

  return (
    <div className="container">
      <h1>Campus Wallet</h1>

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button onClick={handleConnect} disabled={connecting}>
          {address
            ? "Wallet Connected"
            : connecting
            ? "Connecting..."
            : "Connect Wallet"}
        </button>
      </div>

      {address && (
        <div className="address-box">
          <strong>Wallet Address:</strong>
          <br />
          {address}
        </div>
      )}

      <div className="grid">
        <div className="card">
          <Balance address={address} />
        </div>

        <div className="card">
          <SendPayment sender={address} />
        </div>

        <div className="card">
          <QRReceive address={address} />
        </div>

        <div className="card">
          <TxHistory address={address} />
        </div>
      </div>
    </div>
  );
}

export default App;
