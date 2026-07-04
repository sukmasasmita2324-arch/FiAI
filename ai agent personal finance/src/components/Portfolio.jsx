import React, { useState } from 'react'

function Portfolio({ assetValues, holdings, tickers, targetAllocation, onRebalance }) {
  const [rebalanceSuccess, setRebalanceSuccess] = useState(false)

  // Asset Categories Details
  const aaplPrice = tickers.find(t => t.id === 'AAPL')?.price || 2950000
  const tslaPrice = tickers.find(t => t.id === 'TSLA')?.price || 2631500
  const emasPrice = tickers.find(t => t.id === 'EMAS')?.price || 1200000
  const oriPrice = tickers.find(t => t.id === 'ORI25')?.price || 1000000

  // Asset Value Math
  const aaplVal = holdings.AAPL * aaplPrice
  const tslaVal = holdings.TSLA * tslaPrice
  const emasVal = holdings.EMAS * emasPrice
  const oriVal = holdings.ORI25 * oriPrice
  const cashVal = holdings.CASH

  const sahamTotal = aaplVal + tslaVal
  const totalNet = assetValues.total

  // Current Percentages
  const currentPercentages = {
    saham: (sahamTotal / totalNet) * 100,
    emas: (emasVal / totalNet) * 100,
    obligasi: (oriVal / totalNet) * 100,
    kas: (cashVal / totalNet) * 100
  }

  // Calculate Drift
  const drift = {
    saham: currentPercentages.saham - targetAllocation.saham,
    emas: currentPercentages.emas - targetAllocation.emas,
    obligasi: currentPercentages.obligasi - targetAllocation.obligasi,
    kas: currentPercentages.kas - targetAllocation.kas
  }

  // Total absolute drift index
  const totalDrift = Math.abs(drift.saham) + Math.abs(drift.emas) + Math.abs(drift.obligasi) + Math.abs(drift.kas)

  const handleRebalanceClick = () => {
    onRebalance()
    setRebalanceSuccess(true)
    setTimeout(() => {
      setRebalanceSuccess(false)
    }, 4000)
  }

  // Mock Dividend Payments
  const dividends = [
    { id: 1, source: 'ORI25 Pemerintah', type: 'Kupon Bulanan', amount: 112905, status: 'MENDATANG', date: '2026-07-15' },
    { id: 2, source: 'ORI25 Pemerintah', type: 'Kupon Bulanan', amount: 112905, status: 'DITERIMA', date: '2026-06-15' },
    { id: 3, source: 'Apple Inc. (AAPL)', type: 'Dividen Triwulanan', amount: 154000, status: 'DITERIMA', date: '2026-05-20' },
    { id: 4, source: 'ORI25 Pemerintah', type: 'Kupon Bulanan', amount: 112905, status: 'DITERIMA', date: '2026-05-15' }
  ]

  return (
    <div className="grid-2">
      {/* Left Column: Asset Holdings Table */}
      <section className="glass-card flex flex-col gap-sm">
        <div>
          <h3 className="card-title">Kepemilikan Aset</h3>
          <p className="mono-label" style={{ fontSize: '10px' }}>Rincian nilai aset saat ini</p>
        </div>

        <div className="table-responsive">
          <table className="portfolio-table">
            <thead>
              <tr>
                <th>Aset</th>
                <th>Jumlah Unit</th>
                <th>Nilai Pasar</th>
                <th>Alokasi</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 700 }}>Saham AS</span>
                    <span style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)' }}>AAPL & TSLA</span>
                  </div>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>
                  AAPL: {holdings.AAPL.toFixed(2)}<br/>
                  TSLA: {holdings.TSLA.toFixed(2)}
                </td>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  Rp {sahamTotal.toLocaleString('id-ID')}
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>
                  {currentPercentages.saham.toFixed(1)}%
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 700 }}>Emas Antam</span>
                    <span style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)' }}>Logam Mulia</span>
                  </div>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{holdings.EMAS.toFixed(4)} gr</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  Rp {emasVal.toLocaleString('id-ID')}
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>
                  {currentPercentages.emas.toFixed(1)}%
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 700 }}>Obligasi ORI25</span>
                    <span style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)' }}>Kupon Pemerintah</span>
                  </div>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>{holdings.ORI25.toFixed(4)} unit</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  Rp {oriVal.toLocaleString('id-ID')}
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>
                  {currentPercentages.obligasi.toFixed(1)}%
                </td>
              </tr>
              <tr>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontWeight: 700 }}>Kas Tunai</span>
                    <span style={{ fontSize: '11px', color: 'var(--color-on-surface-variant)' }}>IDR Rupiah</span>
                  </div>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>-</td>
                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                  Rp {cashVal.toLocaleString('id-ID')}
                </td>
                <td style={{ fontFamily: 'var(--font-mono)' }}>
                  {currentPercentages.kas.toFixed(1)}%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Right Column: Rebalancing & Dividends Tracker */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Smart Rebalancing Panel */}
        <section className="glass-card rebalance-card flex flex-col gap-sm">
          <div>
            <h3 className="card-title" style={{ color: 'var(--color-tertiary)' }}>
              <span className="material-symbols-outlined">balance</span>
              <span>Rebalancing Portofolio</span>
            </h3>
            <p className="mono-label" style={{ fontSize: '10px' }}>Penyelarasan alokasi risiko target</p>
          </div>

          {rebalanceSuccess && (
            <div className="status-badge success" style={{ padding: '8px 12px', width: '100%', borderRadius: 'var(--radius-default)', fontSize: '12px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>check_circle</span>
              <span>Portofolio berhasil diseimbangkan kembali sesuai profil target Anda!</span>
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span>Target Alokasi Saham:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{targetAllocation.saham}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span>Target Alokasi Emas:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{targetAllocation.emas}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span>Target Alokasi Obligasi:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{targetAllocation.obligasi}%</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span>Target Alokasi Tunai:</span>
              <strong style={{ fontFamily: 'var(--font-mono)' }}>{targetAllocation.kas}%</strong>
            </div>
          </div>

          <div className="drift-meter">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>Indeks Deviasi Portofolio:</span>
              <span style={{ fontSize: '18px', fontWeight: 700, color: totalDrift > 8 ? 'var(--color-warning)' : 'var(--color-secondary)' }}>
                {totalDrift.toFixed(1)}% {totalDrift > 8 ? '(Perlu Rebalancing)' : '(Stabil)'}
              </span>
            </div>
            {totalDrift > 2 && (
              <button className="action-btn-primary" onClick={handleRebalanceClick}>
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>bolt</span>
                <span>Rebalance Sekarang</span>
              </button>
            )}
          </div>
          
          <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)', lineHeight: '1.5' }}>
            *Fitur Rebalance Otomatis akan menjual porsi aset yang berlebih (overallocated) dan membeli aset yang kurang (underallocated) berdasarkan harga pasar terkini tanpa mengenakan biaya komisi tambahan.
          </p>
        </section>

        {/* Dividends Logs Card */}
        <section className="glass-card flex flex-col gap-sm">
          <h3 className="card-title">Log Dividen & Kupon</h3>
          <p className="mono-label" style={{ fontSize: '10px' }}>Pendapatan pasif yang didistribusikan</p>
          
          <div className="table-responsive">
            <table className="portfolio-table" style={{ fontSize: '12px' }}>
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Sumber</th>
                  <th>Jumlah</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {dividends.map(div => (
                  <tr key={div.id}>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{div.date}</td>
                    <td>
                      <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <strong>{div.source}</strong>
                        <span style={{ fontSize: '10px', color: 'var(--color-on-surface-variant)' }}>{div.type}</span>
                      </div>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--color-tertiary)' }}>
                      +Rp {div.amount.toLocaleString('id-ID')}
                    </td>
                    <td>
                      <span className={`status-badge ${div.status === 'DITERIMA' ? 'success' : 'info'}`} style={{ fontSize: '9px', padding: '1px 5px' }}>
                        {div.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Portfolio
