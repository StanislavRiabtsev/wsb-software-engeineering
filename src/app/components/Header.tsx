import { Search, Menu, User, LogIn } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Search className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text font-semibold text-transparent">
                IT Job Trends
              </span>
            </div>

            <nav className="hidden md:flex gap-6">
              <a href="#oferty" className="text-foreground/80 hover:text-foreground transition-colors">
                Oferty
              </a>
              <a href="#technologie" className="text-foreground/80 hover:text-foreground transition-colors">
                Technologie
              </a>
              <a href="#trendy" className="text-foreground/80 hover:text-foreground transition-colors">
                Trendy
              </a>
              <a href="#analizy" className="text-foreground/80 hover:text-foreground transition-colors">
                Analizy
              </a>
              <a href="#kontakt" className="text-foreground/80 hover:text-foreground transition-colors">
                Kontakt
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 text-foreground hover:text-primary transition-colors">
              <LogIn className="h-4 w-4" />
              <span>Zaloguj się</span>
            </button>
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
              <User className="h-4 w-4" />
              <span>Zarejestruj się</span>
            </button>
            <button className="md:hidden p-2 hover:bg-accent rounded-lg transition-colors">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
