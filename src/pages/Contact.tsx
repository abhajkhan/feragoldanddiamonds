import React, { useRef, useState } from 'react';
import { CONTACT_TO_EMAIL } from '../config';


export default function Contact() {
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

    const mailto = `mailto:${CONTACT_TO_EMAIL}?subject=Contact from ${encodeURIComponent(name)}&body=Name: ${encodeURIComponent(name)}%0AEmail: ${encodeURIComponent(email)}%0A%0A${encodeURIComponent(message)}`;
    window.location.href = mailto;
  };

  return (
    <section className="bg-white text-center p-4 sm:p-10">
      <h2 className="text-xl sm:text-2xl font-bold text-primary mb-2 sm:mb-4">Contact Us</h2>
      <div className="text-sm sm:text-base text-gray-700 mb-4 sm:mb-6 space-y-1">
        <div className='flex flex-col items-center justify-center'>
          <span className="font-semibold">Address: </span>
          20/117 Pazhayaparambil Arcade, Kurikkal Nagar, Erattupetta, 686001
          <a href="https://maps.app.goo.gl/bhdojCCjXBV5kR7Q7" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 m-2 px-2 py-1 rounded bg-primary/10 text-primary font-semibold hover:bg-primary hover:text-white transition-colors duration-200 shadow-sm">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c1.104 0 2-.896 2-2s-.896-2-2-2-2 .896-2 2 .896 2 2 2zm0 0c-3.314 0-6 2.239-6 5v2a1 1 0 001 1h10a1 1 0 001-1v-2c0-2.761-2.686-5-6-5z" /></svg>
            Get Directions
          </a>
        </div>
        <div>
          <span className="font-semibold">Phone: </span>
          <a href="tel:09605949094" className="underline text-primary hover:text-primary/80">096059 49094</a>
        </div>
        <div>
          <span className="font-semibold">Email: </span>
          <a href="mailto:feragoldanddiamond@gmail.com" className="underline text-primary hover:text-primary/80">feragoldanddiamond@gmail.com</a>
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