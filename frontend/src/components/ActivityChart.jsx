import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export default function ActivityChart({ history }) {
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return { key: d.toDateString(), day: d.toLocaleDateString('en-KE', { weekday: 'short' }), scans: 0 };
  });
  history.forEach((h) => { const d = days.find((x) => x.key === new Date(h.date).toDateString()); if (d) d.scans += 1; });
  return (
    <div className="h-44" role="img" aria-label="Symptom checks in the last 7 days">
      <ResponsiveContainer>
        <BarChart data={days}>
          <XAxis dataKey="day" tickLine={false} axisLine={false} />
          <YAxis allowDecimals={false} width={24} tickLine={false} axisLine={false} />
          <Tooltip cursor={{ fill: '#E4F1DF' }} />
          <Bar dataKey="scans" name="Checks" fill="#1F4D2B" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
