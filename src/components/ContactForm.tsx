'use client';

import React, { useRef, useState } from 'react';
import { 
  CONTACT_EMAIL, 
  FULL_ADDRESS, 
  PRIMARY_PHONE, 
  GMAP_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  YOUTUBE_URL,
  WHATSAPP_URL
} from '../constants';

export default function ContactForm() {
  const form = useRef(null);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const validate = (name: string, email: string, message: string) => {
    const newErrors: { name?: string; email?: string; message?: string } = {};
    if (!name.trim()) newErrors.name = 'Name is required.';
    if (!email.trim()) newErrors.email = 'Email is required.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Invalid email address.';
    if (!message.trim()) newErrors.message = 'Message is required.';
    return newErrors;
  };

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;

    const formData = new FormData(form.current);
    const name = String(formData.get('name') || '');
    const email = String(formData.get('email') || '');
    const message = String(formData.get('message') || '');
    const validationErrors = validate(name, email, message);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const mailto = `mailto:${CONTACT_EMAIL}?subject=Contact from ${encodeURIComponent(name)}&body=Name: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0A${encodeURIComponent(message)}`;
    window.location.href = mailto;
  };

  return (
    <section className="bg-white text-center p-4 sm:p-10">
      <h2 className="text-xl sm:text-2xl font-bold text-primary mb-2 sm:mb-4">GET IN TOUCH</h2>
      <div className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 space-y-1">
        <div className='flex flex-col items-center justify-center'>
          <span className="font-semibold">Address: </span>
          {FULL_ADDRESS}
          <a href={GMAP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 m-2 px-2 py-1 rounded bg-primary/10 text-primary font-semibold hover:bg-primary hover:text-white transition-colors duration-200 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2zm0 0c-3.314 0-6 2.239-6 5v2a1 1 0 001 1h10a1 1 0 001-1v-2c0-2.761-2.686-5-6-5z" /></svg>
            Get Directions
          </a>
        </div>
        <div>
          <span className="font-semibold">Phone: </span>
          <a href={`tel:${PRIMARY_PHONE.replace('+', '')}`} className="underline text-primary hover:text-primary/80">{PRIMARY_PHONE.replace('+', '')}</a>
        </div>
        <div>
          <span className="font-semibold">Email: </span>
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline text-primary hover:text-primary/80">{CONTACT_EMAIL}</a>
        </div>
        {/* Social Media Links */}
        <div className="flex justify-center gap-4 mt-4">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Whatsapp"
            className="group rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 hover:bg-green-100"
          >
            <svg className="w-6 h-6 text-green-600 group-hover:text-green-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.031-.967-.273-.099-.472-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.372-.01-.571-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.099 3.2 5.077 4.363.71.306 1.263.489 1.695.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.413-.074-.124-.272-.198-.57-.347zm-5.421 6.318h-.001a9.87 9.87 0 01-4.988-1.357l-.357-.213-3.711.982.993-3.617-.232-.372a9.86 9.86 0 01-1.51-5.19c.001-5.455 4.436-9.89 9.893-9.89 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.995c-.003 5.456-4.438 9.891-9.879 9.891zm8.413-18.282A11.815 11.815 0 0012.05.001C5.495.001.06 5.436.058 12c0 2.123.555 4.199 1.607 6.032L.057 24l6.116-1.611A11.93 11.93 0 0012.051 24c6.557 0 11.892-5.435 11.894-12.001a11.82 11.82 0 00-3.48-8.579z"/>
            </svg>
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="group rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-pink-500 hover:bg-pink-100"
          >
            <svg className="w-6 h-6 text-pink-500 group-hover:text-pink-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.069 1.646.069 4.85s-.011 3.584-.069 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.069-4.85.069s-3.584-.011-4.85-.069c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.241-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.014 7.052.072 5.775.13 4.602.443 3.635 1.41 2.668 2.377 2.355 3.55 2.297 4.828 2.239 6.108 2.225 6.517 2.225 12c0 5.483.014 5.892.072 7.172.058 1.278.371 2.451 1.338 3.418.967.967 2.14 1.28 3.418 1.338 1.28.058 1.689.072 7.172.072s5.892-.014 7.172-.072c1.278-.058 2.451-.371 3.418-1.338.967-.967 1.28-2.14 1.338-3.418.058-1.28.072-1.689.072-7.172s-.014-5.892-.072-7.172c-.058-1.278-.371-2.451-1.338-3.418C21.451.443 20.278.13 19 .072 17.72.014 17.311 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a3.999 3.999 0 110-7.998 3.999 3.999 0 010 7.998zm6.406-11.845a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/>
            </svg>
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="group rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-blue-100"
          >
            <svg className="w-6 h-6 text-blue-600 group-hover:text-blue-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.326 24H12.82v-9.294H9.692v-3.622h3.127V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/>
            </svg>
          </a>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Youtube"
            className="group rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-red-600 hover:bg-red-100"
          >
            <svg className="w-6 h-6 text-red-600 group-hover:text-red-700" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.498 6.186a2.994 2.994 0 00-2.112-2.112C19.612 3.5 12 3.5 12 3.5s-7.612 0-9.386.574a2.994 2.994 0 00-2.112 2.112C0 7.96 0 12 0 12s0 4.04.502 5.814a2.994 2.994 0 002.112 2.112C4.388 20.5 12 20.5 12 20.5s7.612 0 9.386-.574a2.994 2.994 0 002.112-2.112C24 16.04 24 12 24 12s0-4.04-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>
        </div>
      </div>
      <form ref={form} onSubmit={sendEmail} className="space-y-3 sm:space-y-4 max-w-xs sm:max-w-md mx-auto">
        <input type="text" name="name" placeholder="Your Name" className="w-full border p-2 rounded text-sm sm:text-base"/>
        {errors.name && <div className="text-red-500 text-xs text-left mt-1">{errors.name}</div>}
        <input type="email" name="email" placeholder="Your Email" className="w-full border p-2 rounded text-sm sm:text-base"/>
        {errors.email && <div className="text-red-500 text-xs text-left mt-1">{errors.email}</div>}
        <textarea name="message" placeholder="Message" className="w-full border p-2 rounded text-sm sm:text-base"></textarea>
        {errors.message && <div className="text-red-500 text-xs text-left mt-1">{errors.message}</div>}
        <button type="submit" className="bg-primary text-white px-4 sm:px-6 py-2 rounded text-sm sm:text-base">Send</button>
      </form>
    </section>
  );
} 