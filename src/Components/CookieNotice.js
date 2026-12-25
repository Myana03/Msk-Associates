import React, { useState, useEffect, useRef } from 'react';

const CookieNotice = () => {
  const [visible, setVisible] = useState(false);
  const barRef = useRef(null);

  useEffect(() => {
    const accepted = localStorage.getItem('cookie-accepted');
    if (!accepted) setVisible(true);
  }, []);

  // Lets the floating buttons sit above the bar while it is showing
  useEffect(() => {
    const root = document.documentElement;
    if (visible && barRef.current) {
      root.style.setProperty('--notice-height', `${barRef.current.offsetHeight}px`);
    }
    return () => root.style.removeProperty('--notice-height');
  }, [visible]);

  const accept = () => {
    localStorage.setItem('cookie-accepted', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      ref={barRef}
      className="fixed bottom-0 left-0 right-0 z-50 px-4 py-2.5 flex items-center justify-center gap-4"
      style={{ backgroundColor: '#20241F', fontFamily: 'Inter, sans-serif' }}
    >
      <p className="text-xs sm:text-sm" style={{ color: '#a09d96' }}>
        We use your enquiry details to reply to you.{' '}
        <a href="/privacy" className="underline whitespace-nowrap" style={{ color: '#fff' }}>Privacy Policy</a>
      </p>
      <button
        onClick={accept}
        className="flex-shrink-0 text-sm font-medium px-4 py-1.5 transition-colors"
        style={{ backgroundColor: '#B33A2E', color: '#ffffff', borderRadius: '8px' }}
        onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#8F2E24'; }}
        onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#B33A2E'; }}
      >
        OK
      </button>
    </div>
  );
};

export default CookieNotice;
