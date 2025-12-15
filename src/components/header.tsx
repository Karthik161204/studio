import React from 'react';
import { Home, User, Briefcase, GraduationCap, Star, Lightbulb } from 'lucide-react';

const navLinks = [
    { href: '#home', label: 'Home', icon: <Home /> },
    { href: '#about', label: 'About', icon: <User /> },
    { href: '#skills-showcase', label: 'Skills', icon: <Lightbulb /> },
    { href: '#projects', label: 'Projects', icon: <Briefcase /> },
    { href: '#education', label: 'Education', icon: <GraduationCap /> },
    { href: '#achievements', label: 'Achievements', icon: <Star /> },
];

const Header = () => {
  return (
    <header className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex h-16 items-center justify-center rounded-full border border-border/40 bg-background/80 px-6 backdrop-blur-sm shadow-lg">
        <nav className="flex items-center gap-4 text-sm">
          {navLinks.map((link) => (
            <a 
              key={link.href}
              href={link.href} 
              className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground transition-colors duration-300 group"
              aria-label={link.label}
            >
              <div className="p-2 bg-transparent rounded-full group-hover:bg-accent/50 transition-colors duration-300">
                {link.icon && React.cloneElement(link.icon, { className: "h-5 w-5"})}
              </div>
              <span className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">{link.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
