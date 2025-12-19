
"use client";

import React, { useState, useEffect } from 'react';
import GitHubAuth from './github-auth';

const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills-showcase', label: 'Skills' },
    { href: '#education', label: 'Education' },
    { href: '#projects', label: 'Projects' },
    { href: '#achievements', label: 'Achievements' },
];

const Header = () => {
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map(link => document.querySelector(link.href) as HTMLElement);
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      for (const section of sections) {
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;
          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            const newActiveLink = `#${section.id}`;
            if (newActiveLink !== activeLink) {
              setActiveLink(newActiveLink);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeLink]);

  return (
    <header className="fixed top-4 right-4 z-50">
      <div className="flex h-14 items-center justify-center rounded-full border border-border/40 bg-background/80 px-4 backdrop-blur-sm shadow-lg">
        <nav className="flex items-center gap-2 text-sm">
          {navLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              className={`relative px-4 py-2 font-medium text-muted-foreground transition-colors duration-300 rounded-full
                ${activeLink === link.href ? 'bg-accent text-accent-foreground' : 'hover:text-foreground'}`
              }
              aria-label={link.label}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="ml-4">
            <GitHubAuth />
        </div>
      </div>
    </header>
  );
};

export default Header;

