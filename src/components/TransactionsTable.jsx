import { useState } from 'react'

const CATEGORY_COLORS = {
  Electronics: '#6366f1',
  'Home & Garden': '#10b981',
  Sports: '#f59e0b',
  Apparel: '#ef4444',
  Beauty: '#ec4899',
  'Food & Beverage': '#3b82f6'
}

export default function TransactionsTable({ data, pagination, onPageChange }) {
  return (
    <div style={{ background: '#fff', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)', overflow: 'hidden' }}>
      <div style={{ padding: '24px 24px 16px', borderBottom: '1px solid #f3f4f6' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#111827' }}>Recent Transactions</h3>
        {pagination && (
          <p style={{ fontSize: '13px', color: '#9ca3af', marginTop: '4px' }}>
            {pagination.total.toLocaleString()} total records
          </p>
        )}
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr style={{ background: '#f9fafb' }}>
              {['Date', 'Product', 'Category', 'Region', 'Units', 'Revenue'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 600, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={row.id} style={{ borderTop: '1px solid #f3f4f6', background: i % 2 === 0 ? '#fff' : '#fafafa' }}>
                <td style={{ padding: '12px 16px', color: '#6b7280' }}>{row.date}</td>
                <td style={{ padding: '12px 16px', fontWeight: 500 }}>{row.product}</td>
                <td style={{ padding: '12px 16px' }}>
                  <span style={{
                    display: 'inline-block',
                    padding: '2px 10px',
                    borderRadius: '99px',
                    fontSize: '12px',
                    fontWeight: 500,
                    background: (CATEGORY_COLORS[row.category] || '#6b7280') + '18',
                    color: CATEGORY_COLORS[row.category] || '#6b7280'
                  }}>
                    {row.category}
                  </span>
                </td>
                <td style={{ padding: '12px 16px', color: '#6b7280' }}>{row.region}</td>
                <td style={{ padding: '12px 16px', color: '#6b7280' }}>{row.units}</td>
                <td style={{ padding: '12px 16px', fontWeight: 600, color: '#111827' }}>
                  ${parseFloat(row.revenue).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pagination && (
        <div style={{ padding: '16px 24px', borderTop: '1px solid #f3f4f6', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: '13px', color: '#9ca3af' }}>
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              style={{
                padding: '6px 14px', borderRadius: '6px', border: '1px solid #e5e7eb',
                background: pagination.page <= 1 ? '#f9fafb' : '#fff',
                color: pagination.page <= 1 ? '#d1d5db' : '#374151',
                cursor: pagination.page <= 1 ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: 500
              }}
            >
              Previous
            </button>
            <button
              onClick={() => onPageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              style={{
                padding: '6px 14px', borderRadius: '6px', border: '1px solid #e5e7eb',
                background: pagination.page >= pagination.totalPages ? '#f9fafb' : '#fff',
                color: pagination.page >= pagination.totalPages ? '#d1d5db' : '#374151',
                cursor: pagination.page >= pagination.totalPages ? 'not-allowed' : 'pointer', fontSize: '13px', fontWeight: 500
              }}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
