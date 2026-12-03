import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Quay về đầu trang"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-[#164B82] text-white border border-[#D9A62E] shadow-[0_6px_18px_rgba(16,43,70,0.22)] flex items-center justify-center hover:bg-[#102B46] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D9A62E]"
    >
      <ArrowUp className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
    </button>
  );
};
