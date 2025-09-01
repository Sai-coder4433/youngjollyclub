import React from 'react';

export interface SocialInitiative {
  icon: React.ReactNode;
  title: string;
  description: string;
  images?: string[];
}

export type Page = 'home' | 'bloodDonation' | 'educationalHelp' | 'treePlantation' | 'culturalProgram';
