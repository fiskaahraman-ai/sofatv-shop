'use client';
import { useEffect, useState } from 'react';
import { IconChat, IconClose } from './Icons';
import { waLink, wa } from '@/config/site';

export default function WhatsAppFloat() {
  const [tip, setTip] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('sf-tip-closed')) return;
    const t = setTimeout(() => setTip(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const closeTip = () => {
    setTip(false);
    sessionStorage.setItem('sf-tip-closed', '1');
  };

  return (
    <div className="sf-float">
      {tip && (
        <div className="sf-float-tip" role="status">
          <p>Online 24/7. Need help with setup or a free trial? Message us on WhatsApp.</p>
          <button type="button" onClick={closeTip} aria-label="Dismiss this tip"><IconClose width={18} height={18} /></button>
        </div>
      )}
      <a className="sf-float-btn" href={waLink(wa.general)} target="_blank" rel="noopener noreferrer" aria-label="Chat with Sofa TV on WhatsApp">
        <IconChat width={28} height={28} />
      </a>
    </div>
  );
}
