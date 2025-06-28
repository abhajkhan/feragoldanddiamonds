'use client'

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../constants';

const WhatsAppButton: React.FC = () => {
  return (
    <button 
      className="bg-green-500 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-600 active:bg-green-700 active:scale-95 active:shadow-inner transition-all duration-200 ease-in-out flex items-center space-x-2 touch-manipulation" 
      onClick={() => window.open(WHATSAPP_URL, '_blank')}
      style={{ touchAction: 'manipulation' }}
    >
      <MessageCircle className="h-5 w-5" />
      <span>WhatsApp Us</span>
    </button>
  );
};

export default WhatsAppButton; 