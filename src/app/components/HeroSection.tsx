import { Search, MapPin, ChevronRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 sm:py-32">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAyYy0yLjIxIDAtNCAxLjc5LTQgNHMxLjc5IDQgNCA0IDQtMS43OSA0LTQtMS43OS00LTQtNHoiIGZpbGw9IiMyNTYzZWIiIGZpbGwtb3BhY2l0eT0iLjEiLz48L2c+PC9zdmc+')] opacity-40"></div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            <span className="text-sm text-primary">1,234 nowych ofert w tym tygodniu</span>
          </div>

          <h1 className="mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            Znajdź idealną pracę w IT
          </h1>
          <p className="mx-auto mb-12 max-w-2xl text-muted-foreground">
            Przeglądaj oferty, analizuj technologie, śledź trendy. Wszystko w jednym miejscu.
          </p>

          <div className="mx-auto max-w-3xl">
            <div className="flex flex-col gap-4 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Stanowisko / technologia / firma..."
                  className="h-14 w-full rounded-lg border border-border bg-background pl-12 pr-4 shadow-lg transition-shadow focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="relative sm:w-48">
                <MapPin className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Lokalizacja"
                  className="h-14 w-full rounded-lg border border-border bg-background pl-12 pr-4 shadow-lg transition-shadow focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <button className="flex h-14 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl">
                <span className="whitespace-nowrap">Szukaj</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Popularne:</span>
              {['React', 'Python', 'DevOps', 'Full Stack', 'Senior'].map((tag) => (
                <button
                  key={tag}
                  className="rounded-full border border-border bg-background px-3 py-1 text-sm transition-colors hover:border-primary hover:text-primary"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
