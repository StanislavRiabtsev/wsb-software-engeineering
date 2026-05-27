import { Filter, X } from 'lucide-react';

const filterCategories = [
  {
    title: 'Technologie',
    items: ['React', 'Python', 'Java', 'AWS', 'Docker', 'TypeScript', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'Poziom doświadczenia',
    items: ['Junior', 'Mid', 'Senior', 'Lead', 'Architect'],
  },
  {
    title: 'Typ pracy',
    items: ['Remote', 'Hybrid', 'Onsite'],
  },
  {
    title: 'Rodzaj umowy',
    items: ['B2B', 'UoP', 'UZ/UoD', 'Kontrakt'],
  },
  {
    title: 'Wynagrodzenie (PLN)',
    items: ['< 10k', '10k - 15k', '15k - 20k', '20k - 25k', '> 25k'],
  },
];

export function Filters() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4">Zaawansowane wyszukiwanie</h2>
          <p className="text-muted-foreground">
            Dostosuj wyniki do swoich potrzeb i znajdź idealną ofertę
          </p>
        </div>

        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-primary" />
              <span>Aktywne filtry: 0</span>
            </div>
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <X className="h-4 w-4" />
              <span>Wyczyść</span>
            </button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filterCategories.map((category) => (
              <div
                key={category.title}
                className="rounded-xl border border-border bg-card p-6"
              >
                <h3 className="mb-4">{category.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <button
                      key={item}
                      className="rounded-full border border-border bg-background px-3 py-1.5 text-sm transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button className="rounded-lg bg-primary px-8 py-3 text-primary-foreground transition-colors hover:bg-primary/90">
              Zastosuj filtry
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
