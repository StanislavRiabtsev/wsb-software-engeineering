import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, Activity, Target } from 'lucide-react';

const trendData = [
  { month: 'Sty', React: 280, Python: 250, Java: 220 },
  { month: 'Lut', React: 290, Python: 260, Java: 215 },
  { month: 'Mar', React: 310, Python: 270, Java: 225 },
  { month: 'Kwi', React: 320, Python: 285, Java: 230 },
  { month: 'Maj', React: 324, Python: 289, Java: 256 },
];

const skillsData = [
  { skill: 'React', count: 324 },
  { skill: 'Python', count: 289 },
  { skill: 'Java', count: 256 },
  { skill: 'AWS', count: 198 },
  { skill: 'Docker', count: 187 },
];

const growthData = [
  { tech: 'Rust', growth: '+45%', trend: 'up' },
  { tech: 'Go', growth: '+38%', trend: 'up' },
  { tech: 'TypeScript', growth: '+32%', trend: 'up' },
  { tech: 'Kubernetes', growth: '+28%', trend: 'up' },
  { tech: 'Angular', growth: '-12%', trend: 'down' },
  { tech: 'PHP', growth: '-18%', trend: 'down' },
];

export function TechTrends() {
  return (
    <section id="trendy" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4">Trendy technologiczne</h2>
          <p className="text-muted-foreground">
            Analiza rynku IT i najpopularniejszych technologii
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3>Popularność technologii</h3>
                <p className="text-sm text-muted-foreground">Ostatnie 5 miesięcy</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="React" stroke="#2563eb" strokeWidth={2} />
                <Line type="monotone" dataKey="Python" stroke="#06b6d4" strokeWidth={2} />
                <Line type="monotone" dataKey="Java" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Activity className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3>Najczęściej wymagane kompetencje</h3>
                <p className="text-sm text-muted-foreground">Top 5 technologii</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={skillsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="skill" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-border bg-card p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10">
              <Target className="h-5 w-5 text-secondary" />
            </div>
            <div>
              <h3>Wzrost i spadek zapotrzebowania</h3>
              <p className="text-sm text-muted-foreground">Zmiana w ostatnim kwartale</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {growthData.map((item) => (
              <div
                key={item.tech}
                className="flex items-center justify-between rounded-lg border border-border p-4"
              >
                <span className="text-foreground">{item.tech}</span>
                <span
                  className={`flex items-center gap-1 ${
                    item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  <TrendingUp
                    className={`h-4 w-4 ${item.trend === 'down' ? 'rotate-180' : ''}`}
                  />
                  <span>{item.growth}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
