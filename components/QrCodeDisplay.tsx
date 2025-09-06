
import React from 'react';

interface QrCodeDisplayProps {
  text: string;
}

export const QrCodeDisplay: React.FC<QrCodeDisplayProps> = ({ text }) => {
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(text)}&bgcolor=f5f5f4`;

  return (
    <div className="p-4 bg-stone-100 rounded-lg inline-block shadow-inner">
      <img src={qrUrl} alt="QR Code" width="160" height="160" />
    </div>
  );
};
