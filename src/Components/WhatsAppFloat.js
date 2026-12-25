import React, { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { getContactPhone } from '../config/contact';

const WhatsAppFloat = () => {
  const contactPhone = getContactPhone();
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setPulse(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!contactPhone.raw) return null;

  const handleClick = () => {
    const text = 'Hello MSKAssociates, I would like to enquire about your services.';
    const url = `https://wa.me/${contactPhone.raw}?text=${encodeURIComponent(text)}`;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) window.location.href = url;
    else window.open(url, '_blank');
  };

  return (
    <div
      className={`fixed right-6 z-50 flex flex-col items-end gap-2 transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
      style={{ bottom: 'calc(1.5rem + var(--notice-height, 0px))' }}
    >
      {/* Tooltip — fades after initial pulse */}
      {pulse && (
        <div className="bg-white text-gray-800 text-xs font-medium px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap">
          Chat with us on WhatsApp
        </div>
      )}

      {/* Button */}
      <button
        onClick={handleClick}
        aria-label="Chat on WhatsApp"
        style={{
          position: 'relative',
          width: '52px', height: '52px',
          backgroundColor: '#25D366',
          borderRadius: '50%',
          border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 8px 28px rgba(37,211,102,0.4)',
          color: '#fff',
          transition: 'transform 0.22s ease, box-shadow 0.22s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 12px 36px rgba(37,211,102,0.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 28px rgba(37,211,102,0.4)'; }}
      >
        <FaWhatsapp size={22} />
      </button>
    </div>
  );
};

export default WhatsAppFloat;
