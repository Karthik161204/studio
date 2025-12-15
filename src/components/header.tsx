import { Palette } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <div className="flex h-14 items-center justify-center rounded-full border border-border/40 bg-background/80 px-6 backdrop-blur-sm shadow-lg">
        <nav className="flex items-center gap-6 text-sm">
          <a href="#home" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <Palette className="h-6 w-6 text-primary-foreground fill-primary" />
            <span className="font-bold text-base">Karthik's Canvas</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
