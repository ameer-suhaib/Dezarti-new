'use client';

import { useState } from 'react';

export default function ContactForm({ dict, locale }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) {
      tempErrors.name = dict.contact.errors.name;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      tempErrors.email = dict.contact.errors.email;
    }
    if (formData.message.trim().length < 10) {
      tempErrors.message = dict.contact.errors.message;
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for active field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-sm border border-stone-200 bg-white p-8 md:p-12 text-center animate-fade-in">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-stone-850">
          ✓
        </div>
        <h3 className="font-serif text-2xl font-light tracking-wide text-black mb-4 uppercase">
          {locale === 'ar' ? 'تم استلام الاستفسار' : 'Enquiry Received'}
        </h3>
        <p className="text-xs leading-relaxed text-stone-600 font-light max-w-sm mx-auto mb-8">
          {dict.contact.success}
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="border border-black px-8 py-3 text-xs font-semibold tracking-widest text-black uppercase hover:bg-black hover:text-[#f3efe8] transition-all duration-300"
        >
          {locale === 'ar' ? 'إرسال رسالة أخرى' : 'Send Another Message'}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 rounded-sm border border-stone-200 bg-white p-8 md:p-12 shadow-sm">
      
      {/* Name Field */}
      <div className="group relative border-b border-stone-200 pb-2 focus-within:border-black transition-colors duration-300">
        <label htmlFor="name" className="block text-[9px] font-bold tracking-widest text-stone-400 uppercase mb-1">
          {dict.contact.name}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={status === 'submitting'}
          className="w-full bg-transparent text-sm text-black py-1.5 focus:outline-none placeholder-stone-300"
          placeholder={locale === 'ar' ? 'ادخل اسمك الكامل' : 'Enter your full name'}
        />
        {errors.name && (
          <p className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider mt-1">{errors.name}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="group relative border-b border-stone-200 pb-2 focus-within:border-black transition-colors duration-300">
        <label htmlFor="email" className="block text-[9px] font-bold tracking-widest text-stone-400 uppercase mb-1">
          {dict.contact.email}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          disabled={status === 'submitting'}
          className="w-full bg-transparent text-sm text-black py-1.5 focus:outline-none placeholder-stone-300"
          placeholder="name@example.com"
        />
        {errors.email && (
          <p className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider mt-1">{errors.email}</p>
        )}
      </div>

      {/* Message Field */}
      <div className="group relative border-b border-stone-200 pb-2 focus-within:border-black transition-colors duration-300">
        <label htmlFor="message" className="block text-[9px] font-bold tracking-widest text-stone-400 uppercase mb-1">
          {dict.contact.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          disabled={status === 'submitting'}
          className="w-full bg-transparent text-sm text-black py-1.5 focus:outline-none placeholder-stone-300 resize-none"
          placeholder={locale === 'ar' ? 'اكتب تفاصيل طلبك هنا...' : 'Write details of your custom request here...'}
        />
        {errors.message && (
          <p className="text-[10px] text-stone-500 font-semibold uppercase tracking-wider mt-1">{errors.message}</p>
        )}
      </div>

      {/* Status Error Display */}
      {status === 'error' && (
        <div className="p-4 bg-stone-50 border border-stone-200 rounded-sm">
          <p className="text-xs text-stone-600 font-semibold uppercase tracking-wider text-center">
            {locale === 'ar' 
              ? 'حدث خطأ أثناء الإرسال. يرجى المحاولة مرة أخرى.' 
              : 'An error occurred. Please try again.'}
          </p>
        </div>
      )}

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full bg-black py-4 text-xs font-bold tracking-widest text-[#f3efe8] uppercase hover:bg-stone-800 transition-colors duration-300 disabled:bg-stone-400 flex items-center justify-center gap-2 rounded-sm shadow-md"
        >
          {status === 'submitting' ? (
            <>
              <span className="h-3 w-3 animate-spin rounded-full border border-stone-400 border-t-white" />
              {dict.contact.submitting}
            </>
          ) : (
            dict.contact.submit
          )}
        </button>
      </div>

    </form>
  );
}
