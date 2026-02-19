import { QRCodeSVG } from "qrcode.react";

export default function QRReceive({ address }) {
  if (!address) return null;

  return (
    <div>
      <h3>Receive Payment</h3>
      <QRCodeSVG value={address} />
    </div>
  );
}
