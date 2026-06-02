'use client';

import { useState } from 'react';
import { MessageSquare, X } from 'lucide-react';

export default function WhatsappWidget({ dict, locale }) {
  const [isOpen, setIsOpen] = useState(false);
  
  // Luxury advisor WhatsApp phone number (mock)
  const phoneNumber = "97145550192";
  const defaultMessage = dict.whatsapp.queryMessage;
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className={`fixed bottom-8 z-50 flex flex-col items-end gap-4 transition-all duration-300 ${
      locale === 'ar' ? 'left-8 items-start' : 'right-8 items-end'
    }`}>
      
      {/* Advisor Chat Panel */}
      {isOpen && (
        <div className="w-80 overflow-hidden rounded-lg border border-stone-200 bg-white shadow-2xl transition-all duration-300 animate-fade-in">
          {/* Header */}
          <div className="bg-black p-5 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-600 bg-stone-900 text-xs font-bold tracking-wider font-serif text-[#f3efe8]">
                  D
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold tracking-wider">DEZARTI</h4>
                  <p className="text-[10px] text-stone-400 uppercase tracking-widest">{dict.whatsapp.widgetText}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-stone-400 hover:text-white transition-colors focus:outline-none"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Message Area */}
          <div className="bg-stone-50 p-6">
            <div className="rounded-lg border border-stone-100 bg-white p-4 shadow-sm">
              <p className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider mb-1">
                {locale === 'ar' ? 'مستشار العطور' : 'Fragrance Advisor'}
              </p>
              <p className="text-xs leading-relaxed text-stone-700">
                {dict.whatsapp.widgetHello}
              </p>
            </div>
          </div>

          {/* Action Button */}
          <div className="bg-white p-4 border-t border-stone-100">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 bg-black py-3 text-center text-xs font-semibold tracking-widest text-[#f3efe8] uppercase hover:bg-stone-800 transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
              {dict.whatsapp.widgetCta}
            </a>
          </div>
        </div>
      )}

      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-black text-[#f3efe8] shadow-xl hover:bg-stone-855 hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none"
        aria-label="Contact via WhatsApp"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageSquare className="h-6 w-6 stroke-[1.5]" />
        )}
      </button>
      
    </div>
  );
}
