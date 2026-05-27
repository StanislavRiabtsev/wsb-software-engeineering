import { Code, Database, Cloud, Container, Cpu, Braces, Zap, Server } from 'lucide-react';

const technologies = [
  { name: 'React', icon: Braces, jobs: 324, color: 'from-blue-500 to-cyan-500' },
  { name: 'Python', icon: Code, jobs: 289, color: 'from-blue-600 to-yellow-500' },
  { name: 'Java', icon: Cpu, jobs: 256, color: 'from-red-500 to-orange-500' },
  { name: 'AWS', icon: Cloud, jobs: 198, color: 'from-orange-500 to-yellow-500' },
  { name: 'Docker', icon: Container, jobs: 187, color: 'from-blue-400 to-blue-600' },
  { name: 'PostgreSQL', icon: Database, jobs: 165, color: 'from-blue-700 to-indigo-600' },
  { name: 'Node.js', icon: Server, jobs: 156, color: 'from-green-600 to-emerald-500' },
  { name: 'TypeScript', icon: Zap, jobs: 143, color: 'from-blue-500 to-blue-700' },
];

export function PopularTechnologies() {
  return (
    <section id="technologie" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4">Najpopularniejsze technologie</h2>
          <p className="text-muted-foreground">
            Zobacz, które technologie są najbardziej poszukiwane na rynku
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech) => {
            const Icon = tech.icon;
            return (
              <div
                key={tech.name}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-lg bg-gradient-to-br ${tech.color}`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1">{tech.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {tech.jobs} ofert
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-accent transition-all duration-300 group-hover:w-full"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
