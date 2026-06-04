import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts'

const fmt = (v) => `$${(v / 1000).toFixed(0)}k`

export default function RevenueChart({ data }) {
  return (
    <div style={{ background: '#fff', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
      <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111827', marginBottom: '20px' }}>
        Revenue &amp; Orders by Month
      </h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="monthLabel" tick={{ fontSize: 12, fill: '#9ca3af' }} tickLine={false} />
          <YAxis yAxisId="left" tickFormatter={fmt} tick={{ fontSize: 12, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
          <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
          <Tooltip
            formatter={(val, name) => name === 'revenue' ? [`$${val.toLocaleString()}`, 'Revenue'] : [val.toLocaleString(), 'Orders']}
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <Legend wrapperStyle={{ fontSize: '13px' }} />
          <Area yAxisId="left" type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#colorRevenue)" name="revenue" />
          <Area yAxisId="right" type="monotone" dataKey="orders" stroke="#10b981" strokeWidth={2} fill="none" name="orders" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
