import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MapPin, TrendingUp, Award } from 'lucide-react';

const locationData = [
  { city: 'Warszawa', jobs: 456 },
  { city: 'Kraków', jobs: 298 },
  { city: 'Wrocław', jobs: 234 },
  { city: 'Poznań', jobs: 187 },
  { city: 'Gdańsk', jobs: 165 },
  { city: 'Łódź', jobs: 123 },
];

const techRanking = [
  { name: 'JavaScript', value: 456, color: '#f7df1e' },
  { name: 'Python', value: 398, color: '#3776ab' },
  { name: 'Java', value: 345, color: '#007396' },
  { name: 'C#', value: 234, color: '#239120' },
  { name: 'PHP', value: 198, color: '#777bb4' },
  { name: 'Go', value: 167, color: '#00add8' },
];

const COLORS = ['#2563eb', '#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];

export function AnalyticsDashboard() {
  return (
    <section id="analizy" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="mb-4">Dashboard analityczny</h2>
          <p className="text-muted-foreground">
            Kompleksowa analiza rynku pracy IT w Polsce
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-6">
          <div className="rounded-xl border border-border bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground">
            <div className="mb-2 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              <span className="text-sm opacity-90">Łącznie ofert</span>
            </div>
            <p className="mb-1">1,234</p>
            <span className="text-sm opacity-75">+12% vs poprzedni miesiąc</span>
          </div>

          <div className="rounded-xl border border-border bg-gradient-to-br from-accent to-accent/80 p-6 text-white">
            <div className="mb-2 flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span className="text-sm opacity-90">Lokalizacje</span>
            </div>
            <p className="mb-1">28</p>
            <span className="text-sm opacity-75">Miasta w całej Polsce</span>
          </div>

          <div className="rounded-xl border border-border bg-gradient-to-br from-secondary to-secondary/80 p-6 text-white">
            <div className="mb-2 flex items-center gap-2">
              <Award className="h-5 w-5" />
              <span className="text-sm opacity-90">Technologie</span>
            </div>
            <p className="mb-1">156</p>
            <span className="text-sm opacity-75">Różnych kompetencji</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-6">
              <h3 className="mb-2">Mapa lokalizacji ofert</h3>
              <p className="text-sm text-muted-foreground">
                Rozkład ofert pracy według miast
              </p>
            </div>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={locationData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" stroke="#64748b" />
                <YAxis dataKey="city" type="category" stroke="#64748b" width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="jobs" fill="#2563eb" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-6">
              <h3 className="mb-2">Ranking technologii</h3>
              <p className="text-sm text-muted-foreground">
                Najpopularniejsze języki programowania
              </p>
            </div>
            <div className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={techRanking}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {techRanking.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 gap-3 w-full">
                {techRanking.map((tech, index) => (
                  <div key={tech.name} className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <span className="text-sm text-muted-foreground">
                      {tech.name}: {tech.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
