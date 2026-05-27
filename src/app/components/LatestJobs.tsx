import { MapPin, Briefcase, Clock, TrendingUp, ChevronRight } from 'lucide-react';

const jobs = [
  {
    id: 1,
    title: 'Senior React Developer',
    company: 'TechCorp',
    location: 'Warszawa',
    remote: 'Hybrid',
    salary: '18 000 - 24 000 PLN',
    tags: ['React', 'TypeScript', 'Node.js'],
    posted: '2 dni temu',
    level: 'Senior',
  },
  {
    id: 2,
    title: 'Python Backend Engineer',
    company: 'DataFlow Inc.',
    location: 'Kraków',
    remote: 'Remote',
    salary: '16 000 - 22 000 PLN',
    tags: ['Python', 'Django', 'PostgreSQL'],
    posted: '3 dni temu',
    level: 'Mid',
  },
  {
    id: 3,
    title: 'DevOps Engineer',
    company: 'CloudFirst',
    location: 'Wrocław',
    remote: 'Hybrid',
    salary: '20 000 - 28 000 PLN',
    tags: ['AWS', 'Docker', 'Kubernetes'],
    posted: '1 dzień temu',
    level: 'Senior',
  },
  {
    id: 4,
    title: 'Full Stack Developer',
    company: 'StartupHub',
    location: 'Poznań',
    remote: 'Remote',
    salary: '14 000 - 19 000 PLN',
    tags: ['React', 'Python', 'MongoDB'],
    posted: '4 dni temu',
    level: 'Mid',
  },
  {
    id: 5,
    title: 'Java Backend Developer',
    company: 'Enterprise Solutions',
    location: 'Gdańsk',
    remote: 'Onsite',
    salary: '17 000 - 23 000 PLN',
    tags: ['Java', 'Spring', 'MySQL'],
    posted: '5 dni temu',
    level: 'Senior',
  },
  {
    id: 6,
    title: 'Frontend React Developer',
    company: 'Digital Agency',
    location: 'Łódź',
    remote: 'Remote',
    salary: '12 000 - 17 000 PLN',
    tags: ['React', 'CSS', 'JavaScript'],
    posted: '1 dzień temu',
    level: 'Mid',
  },
];

export function LatestJobs() {
  return (
    <section id="oferty" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h2 className="mb-4">Najnowsze oferty pracy</h2>
            <p className="text-muted-foreground">
              Sprawdź najświeższe ogłoszenia z całej Polski
            </p>
          </div>
          <button className="hidden sm:flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 transition-colors hover:bg-accent">
            <span>Zobacz wszystkie</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/50"
            >
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="mb-2 group-hover:text-primary transition-colors">{job.title}</h3>
                  <p className="text-muted-foreground">{job.company}</p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                  {job.level}
                </span>
              </div>

              <div className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Briefcase className="h-4 w-4" />
                  <span>{job.remote}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{job.posted}</span>
                </div>
              </div>

              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-accent" />
                <span className="text-foreground">{job.salary}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center sm:hidden">
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 transition-colors hover:bg-accent">
            <span>Zobacz wszystkie</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
