export interface ProfileItem {
  name: string;
  meta: string;
  handle: string;
  href: string;
  image: string;
  fallbackImage?: string;
  background: string;
  color: string;
  accent: string;
  border: string;
  windowBg: string;
  windowDot: string;
}

export const profiles: ProfileItem[] = [
  {
    name: 'LeetCode',
    meta: 'Data Structures & Algorithms',
    handle: '@aryansuryas',
    href: 'https://leetcode.com/u/aryansuryas/',
    image: '/leetcode-profile.png',
    fallbackImage: '/profiles/leetcode.svg',
    background: '#FFA116',
    color: '#181717',
    accent: '#181717',
    border: 'rgba(24, 23, 23, 0.12)',
    windowBg: '#111111',
    windowDot: '#555555',
  },
  {
    name: 'YouTube',
    meta: 'Video Content & Demos',
    handle: '@aryansuryas',
    href: 'https://www.youtube.com/@aryansuryas',
    image: '/profiles/youtube.svg',
    background: '#E50000',
    color: '#FFFFFF',
    accent: '#FFFFFF',
    border: 'rgba(255, 255, 255, 0.14)',
    windowBg: '#111111',
    windowDot: '#555555',
  },
  {
    name: 'LinkedIn',
    meta: 'Professional Network',
    handle: 'in/aryansuryas',
    href: 'https://www.linkedin.com/in/aryansuryas/',
    image: '/profiles/linkedin.svg',
    background: '#0A66C2',
    color: '#FFFFFF',
    accent: '#FFFFFF',
    border: 'rgba(255, 255, 255, 0.14)',
    windowBg: '#111111',
    windowDot: '#555555',
  },
  {
    name: 'GitHub',
    meta: 'Open Source & Projects',
    handle: 'aryansuryas',
    href: 'https://github.com/aryansuryas',
    image: '/profiles/github.svg',
    background: '#181717',
    color: '#FFFFFF',
    accent: '#FFFFFF',
    border: 'rgba(255, 255, 255, 0.12)',
    windowBg: '#111111',
    windowDot: '#555555',
  },
];
