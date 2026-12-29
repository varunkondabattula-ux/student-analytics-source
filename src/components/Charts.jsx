import { ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, Tooltip, Legend } from 'recharts'

export function ChartCard({ title, children }) {
  return (<section className="card"><h3>{title}</h3>
    <ResponsiveContainer width="100%" height={220}>{children}</ResponsiveContainer>
  </section>)
}
export const DeptBar = ({ data, onSelect }) => (
  <ChartCard title="Department-wise average marks">
    <BarChart data={data}><XAxis dataKey="name" /><YAxis domain={[0, 100]} /><Tooltip />
      <Bar dataKey="average" fill="#4f46e5" onClick={(d) => onSelect(d.name)} />
    </BarChart>
  </ChartCard>)
export const PassPie = ({ data, onSelect }) => (
  <ChartCard title="Pass / fail distribution">
    <PieChart><Pie data={data} dataKey="value" nameKey="name" label onClick={(d) => onSelect(d.name)}>
      <Cell fill="#16a34a" /><Cell fill="#dc2626" />
    </Pie><Tooltip /><Legend /></PieChart>
  </ChartCard>)
export const SemesterLine = ({ data, onSelect }) => (
  <ChartCard title="Semester-wise performance trend">
    <LineChart data={data} onClick={(e) => e?.activeLabel && onSelect(Number(e.activeLabel))}>
      <XAxis dataKey="name" /><YAxis domain={[0, 100]} /><Tooltip />
      <Line dataKey="average" stroke="#ea580c" strokeWidth={3} />
    </LineChart>
  </ChartCard>)
