export default function KPICard({ title, value, subtitle, color }) {
  return (
    <div style={{
      background: '#fff',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      borderLeft: `4px solid ${color || '#6366f1'}`,
      flex: '1',
      minWidth: '200px'
    }}>
      <p style={{ fontSize: '13px', color: '#6b7280', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
        {title}
      </p>
      <p style={{ fontSize: '28px', fontWeight: 700, color: '#111827', marginBottom: '4px' }}>
        {value}
      </p>
      {subtitle && (
        <p style={{ fontSize: '13px', color: '#9ca3af' }}>{subtitle}</p>
      )}
    </div>
  )
}
