import { Database, Cpu, BarChart3 } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: 'Agregujemy oferty',
    description: 'Zbieramy oferty pracy z wielu źródeł w jednym miejscu',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Cpu,
    title: 'Analizujemy dane',
    description: 'Przetwarzamy technologie, wymagania i trendy rynkowe',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: BarChart3,
    title: 'Prezentujemy wyniki',
    description: 'Pokazujemy przejrzyste wyniki i analizy rynku IT',
    color: 'from-cyan-500 to-blue-500',
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4">Jak działa system?</h2>
          <p className="text-muted-foreground">
            Prosty proces, który pomaga Ci znaleźć idealną pracę
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="absolute left-1/2 top-20 hidden h-0.5 w-full bg-gradient-to-r from-primary/50 to-accent/50 md:block"></div>
                )}
                <div className="relative rounded-xl border border-border bg-card p-8 text-center">
                  <div className="relative z-10 mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg">
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-100`}></div>
                    <Icon className="relative z-10 h-10 w-10 text-white" />
                  </div>
                  <div className="mb-2 flex items-center justify-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm text-primary">
                      {index + 1}
                    </span>
                    <h3>{step.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
