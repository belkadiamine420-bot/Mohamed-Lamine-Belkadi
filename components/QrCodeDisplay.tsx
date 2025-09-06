import React from 'react';

interface QrCodeDisplayProps {
  text: string;
}

export const QrCodeDisplay: React.FC<QrCodeDisplayProps> = ({ text }) => {
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(text)}&bgcolor=EAE6E1&color=0F1A1A&q=H&margin=1`;

  return (
    <div className="relative w-52 h-52 flex items-center justify-center">
      <svg className="absolute w-full h-full text-[--accent-gold]/80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2 L2 2 L2 20" stroke="currentColor" strokeWidth="1" />
        <path d="M80 2 L98 2 L98 20" stroke="currentColor" strokeWidth="1" />
        <path d="M20 98 L2 98 L2 80" stroke="currentColor" strokeWidth="1" />
        <path d="M80 98 L98 98 L98 80" stroke="currentColor" strokeWidth="1" />
      </svg>
      <div className="p-2 bg-[--text-primary] rounded-lg shadow-lg">
        <img src={qrUrl} alt="QR Code" width="160" height="160" className="rounded-sm"/>
      </div>
    </div>
  );
};