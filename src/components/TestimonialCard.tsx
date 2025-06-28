'use client'

import React from 'react';
import { Star } from 'lucide-react';

interface TestimonialCardProps {
  text: string;
  author: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ text, author }) => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center mb-4">
        <div className="flex text-yellow-400 mr-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-5 w-5 fill-current" />
          ))}
        </div>
      </div>
      <p className="text-gray-600 mb-4 italic">
        &ldquo;{text}&rdquo;
      </p>
      <p className="font-semibold text-gray-800">- {author}</p>
    </div>
  );
};

export default TestimonialCard; 