'use client'

import React from 'react';
import { Crown, Sparkles, Award, Shield } from 'lucide-react';

type IconName = 'Crown' | 'Sparkles' | 'Award' | 'Shield';

interface SpecialtyCardProps {
  iconName: IconName;
  title: string;
  description: string;
}

const iconMap = {
  Crown,
  Sparkles,
  Award,
  Shield,
};

const SpecialtyCard: React.FC<SpecialtyCardProps> = ({ iconName, title, description }) => {
  const Icon = iconMap[iconName];
  
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl p-8 text-center group hover:scale-105 transition-all duration-300">
      <Icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:text-yellow-600 transition-colors" />
      <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default SpecialtyCard; 