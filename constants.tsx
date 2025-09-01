import React from 'react';
import type { SocialInitiative } from './types';

const EducationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path d="M12 14l9-5-9-5-9 5 9 5z" />
    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0v6" />
  </svg>
);

const BloodDonationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
);

const TreePlantationIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h10a2 2 0 002-2v-1a2 2 0 012-2h1.945M7.882 4.046a1 1 0 01.756-1.046 9.004 9.004 0 0111.912 0 1 1 0 01.756 1.046c-.22.868-.456 1.734-.712 2.588-.225.728-.466 1.454-.716 2.164a1 1 0 01-1.638.562L12 11.01l-4.243 4.243a1 1 0 01-1.414 0L3 11.01l.243-1.215a1 1 0 01.894-.894L5.5 8.5l.691-3.456a1 1 0 01.894-.894L7.882 4.046z" />
  </svg>
);

const CulturalActivitiesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" />
  </svg>
);


export const socialInitiatives: SocialInitiative[] = [
  {
    icon: <EducationIcon />,
    title: 'शैक्षणिक मदत',
    description: 'गरजू विद्यार्थ्यांना शैक्षणिक साहित्य वाटप आणि शिष्यवृत्ती देऊन त्यांच्या शिक्षणाला हातभार लावतो.',
    images: [
      'https://abhi2227.github.io/young-jolly-club-chakan/img/bench-school.png',
      'https://abhi2227.github.io/young-jolly-club-chakan/img/school-yjc.png'
    ]
  },
  {
    icon: <BloodDonationIcon />,
    title: 'रक्तदान शिबिर',
    description: '"रक्तदान, श्रेष्ठ दान" या उक्तीनुसार, दरवर्षी भव्य रक्तदान शिबिराचे आयोजन केले जाते.',
  },
  {
    icon: <TreePlantationIcon />,
    title: 'वृक्षारोपण',
    description: 'पर्यावरणाचा समतोल राखण्यासाठी आणि हरित चाकणसाठी आम्ही वृक्षारोपण कार्यक्रम राबवतो.',
  },
  {
    icon: <CulturalActivitiesIcon />,
    title: 'सांस्कृतिक कार्यक्रम',
    description: 'लहान मुलांपासून मोठ्यांपर्यंत सर्वांसाठी विविध सांस्कृतिक आणि कलागुणांना वाव देणारे कार्यक्रम.',
    images: [
      'https://abhi2227.github.io/young-jolly-club-chakan/img/karykram.png',
      'https://abhi2227.github.io/young-jolly-club-chakan/img/independance-day.png'
    ]
  },
];
