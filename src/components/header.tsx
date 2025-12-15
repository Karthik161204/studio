import React from 'react';

const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills-showcase', label: 'Skills' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#achievements', label: 'Achievements' },
];

const Header = () => {
  return (
    <header className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex h-14 items-center justify-center rounded-full border border-border/40 bg-background/80 px-8 backdrop-blur-sm shadow-lg">
        <nav className="flex items-center gap-6 text-sm">
          {navLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              className="font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              aria-label={link.label}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
