import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer id="kontakt" className="border-t border-border bg-muted/30 py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="mb-4">IT Job Trends</h4>
            <p className="text-sm text-muted-foreground">
              Najprostsza platforma do wyszukiwania ofert pracy w IT. Wszystko w jednym miejscu.
            </p>
          </div>

          <div>
            <h4 className="mb-4">Nawigacja</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#oferty" className="hover:text-foreground transition-colors">
                  Oferty pracy
                </a>
              </li>
              <li>
                <a href="#technologie" className="hover:text-foreground transition-colors">
                  Technologie
                </a>
              </li>
              <li>
                <a href="#trendy" className="hover:text-foreground transition-colors">
                  Trendy
                </a>
              </li>
              <li>
                <a href="#analizy" className="hover:text-foreground transition-colors">
                  Analizy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Dla deweloperów</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  API
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Dokumentacja
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Status
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Informacje</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  O nas
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Polityka prywatności
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Regulamin
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition-colors">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 IT Job Trends. Wszystkie prawa zastrzeżone.
          </p>
          <div className="flex gap-4">
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background transition-colors hover:border-primary hover:text-primary"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background transition-colors hover:border-primary hover:text-primary"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background transition-colors hover:border-primary hover:text-primary"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-background transition-colors hover:border-primary hover:text-primary"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
