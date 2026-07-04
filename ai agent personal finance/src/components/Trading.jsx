import React, { useState, useEffect } from 'react'

function Trading({ tickers, holdings, transactions, onExecuteTrade }) {
  const [selectedAssetId, setSelectedAssetId] = useState('AAPL')
  const [tradeType, setTradeType] = useState('BUY') // BUY, SELL
  const [quantity, setQuantity] = useState(1)
  const [priceHistory, setPriceHistory] = useState({
    AAPL: [2920000, 2935000, 2910000, 2940000, 2930000, 2945000, 2950000],
    TSLA: [2680000, 2660000, 2650000, 2640000, 2655000, 2620000, 2631500],
    EMAS: [1190000, 1192000, 1195000, 1198000, 1197000, 1199000, 1200000],
    ORI25: [1000000, 1000000, 1000000, 1000000, 1000000, 1000000, 1000000],
    BTC: [940000000, 955000000, 950000000, 965000000, 970000000, 978000000, 980000000]
  })
  const [alert, setAlert] = useState(null)

  const selectedTicker = tickers.find(t => t.id === selectedAssetId) || tickers[0]
  const currentPrice = selectedTicker.price
  const userHoldings = holdings[selectedAssetId] || 0

  // Update price history whenever ticker values change
  useEffect(() => {
    setPriceHistory(prev => {
      const updated = { ...prev }
      tickers.forEach(t => {
        const history = updated[t.id] || []
        const newHistory = [...history.slice(1), t.price] // Slide window
        updated[t.id] = newHistory
      })
      return updated
    })
  }, [tickers])

  // Get SVG path for historical data points
  const getSvgPath = (points) => {
    if (!points || points.length === 0) return ''
    const minVal = Math.min(...points) * 0.995
    const maxVal = Math.max(...points) * 1.005
    const valRange = maxVal - minVal || 1

    const width = 360
    const step = width / (points.length - 1)

    const coords = points.map((p, index) => {
      const x = index * step
      const yPercent = (p - minVal) / valRange
      const y = 120 - (yPercent * 90 + 15) // mapped to [15, 105] in Y space
      return { x, y }
    })

    let d = `M ${coords[0].x} ${coords[0].y}`
    for (let i = 1; i < coords.length; i++) {
      const prev = coords[i - 1]
      const curr = coords[i]
      const cpX1 = prev.x + step / 2
      const cpY1 = prev.y
      const cpX2 = curr.x - step / 2
      const cpY2 = curr.y
      d += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${curr.x} ${curr.y}`
    }

    const fillPath = `${d} L 360 120 L 0 120 Z`
    return { linePath: d, fillPath }
  }

  const activeHistory = priceHistory[selectedAssetId] || [currentPrice]
  const { linePath, fillPath } = getSvgPath(activeHistory)

  // Handle transaction submit
  const handleSubmit = (e) => {
    e.preventDefault()
    const qty = parseFloat(quantity)
    if (isNaN(qty) || qty <= 0) {
      setAlert({ type: 'error', message: 'Jumlah unit harus lebih besar dari 0' })
      return
    }

    const result = onExecuteTrade(tradeType, selectedAssetId, qty, currentPrice)
    if (result.success) {
      setAlert({ type: 'success', message: result.message })
      setQuantity(1)
    } else {
      setAlert({ type: 'error', message: result.message })
    }

    setTimeout(() => setAlert(null), 4000)
  }

  return (
    <div className="grid-2">
      {/* Left Column: Assets List and Live Chart */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Assets List */}
        <section className="glass-card flex flex-col gap-xs">
          <h3 className="card-title">Aset Trading</h3>
          <p className="mono-label" style={{ fontSize: '10px' }}>Harga pasar real-time</p>
          
          <div className="trade-assets-list">
            {tickers.map(ticker => {
              const holdingQty = holdings[ticker.id] || 0
              const isSelected = selectedAssetId === ticker.id
              return (
                <div 
                  key={ticker.id} 
                  className={`asset-row ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedAssetId(ticker.id)}
                >
                  <div className="asset-meta">
                    <span className="asset-symbol">{ticker.id}</span>
                    <span className="asset-name">{ticker.name}</span>
                  </div>
                  
                  {holdingQty > 0 && (
                    <div style={{ background: 'var(--color-primary-container)', padding: '2px 8px', borderRadius: 'var(--radius-sm)', fontSize: '11px', color: 'var(--color-primary)' }}>
                      Milik: {holdingQty.toFixed(2)}
                    </div>
                  )}

                  <div className="asset-price-col">
                    <span className="asset-price-val">Rp {ticker.price.toLocaleString('id-ID')}</span>
                    <span className={`ticker-change ${ticker.change >= 0 ? 'trend-up' : 'trend-down'}`} style={{ fontSize: '11px' }}>
                      {ticker.change >= 0 ? '+' : ''}{ticker.change}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Live SVG price chart */}
        <section className="glass-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div>
              <h3 className="card-title">Live Chart - {selectedAssetId}</h3>
              <p className="mono-label" style={{ fontSize: '10px' }}>Diperbarui setiap 4 detik</p>
            </div>
            <div className="badge-live">
              <span className="pulse-dot"></span>
              <span>LIVE FEED</span>
            </div>
          </div>

          <div style={{ height: '120px', width: '100%', position: 'relative' }}>
            <svg 
              className="w-full h-full"
              style={{ width: '100%', height: '100%' }}
              viewBox="0 0 360 120"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="tradeGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={fillPath} fill="url(#tradeGradient)" />
              <path d={linePath} fill="none" stroke="var(--color-secondary)" strokeWidth="2.5" strokeLinecap="round" />
              {activeHistory.length > 0 && (
                <circle cx="360" cy={120 - (((activeHistory[activeHistory.length - 1] - Math.min(...activeHistory) * 0.995) / (Math.max(...activeHistory) * 1.005 - Math.min(...activeHistory) * 0.995 || 1)) * 90 + 15)} r="4" fill="var(--color-secondary)" className="pulse-dot" />
              )}
            </svg>
          </div>
        </section>
      </div>

      {/* Right Column: Trade Form & Transaction Logs */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Order Form Card */}
        <section className="glass-card trade-panel">
          <h3 className="card-title">Form Transaksi</h3>
          
          {alert && (
            <div className={`status-badge ${alert.type === 'success' ? 'success' : 'error'}`} style={{ padding: '8px 12px', width: '100%', borderRadius: 'var(--radius-default)', fontSize: '12px' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                {alert.type === 'success' ? 'check_circle' : 'error'}
              </span>
              <span>{alert.message}</span>
            </div>
          )}

          <div className="trade-toggle">
            <button 
              className={`trade-type-btn buy ${tradeType === 'BUY' ? 'active' : ''}`}
              onClick={() => setTradeType('BUY')}
            >
              BELI
            </button>
            <button 
              className={`trade-type-btn sell ${tradeType === 'SELL' ? 'active' : ''}`}
              onClick={() => setTradeType('SELL')}
            >
              JUAL
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label className="mono-label">Pilih Jumlah</label>
              <div className="form-input-container">
                <input 
                  type="number" 
                  step="0.01"
                  min="0.01"
                  className="form-input" 
                  value={quantity}
                  onChange={e => setQuantity(e.target.value)}
                  required 
                />
                <span className="form-input-suffix">{selectedAssetId === 'EMAS' ? 'gram' : 'unit'}</span>
              </div>
            </div>

            <div className="trade-calc-summary">
              <div className="summary-row">
                <span>Harga Per Unit:</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>Rp {currentPrice.toLocaleString('id-ID')}</span>
              </div>
              <div className="summary-row">
                <span>Kepemilikan Aset:</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{userHoldings.toFixed(2)} {selectedAssetId === 'EMAS' ? 'gram' : 'unit'}</span>
              </div>
              <div className="summary-row">
                <span>Saldo Tunai:</span>
                <span style={{ fontFamily: 'var(--font-mono)' }}>Rp {holdings.CASH.toLocaleString('id-ID')}</span>
              </div>
              <div className="summary-row total">
                <span>Estimasi Total:</span>
                <span style={{ color: tradeType === 'BUY' ? 'var(--color-secondary)' : 'var(--color-error)', fontWeight: 700 }}>
                  Rp {(quantity * currentPrice).toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            <button 
              type="submit" 
              className={`submit-trade-btn ${tradeType === 'BUY' ? 'buy' : 'sell'}`}
              disabled={tradeType === 'BUY' ? (holdings.CASH < quantity * currentPrice) : (userHoldings < quantity)}
            >
              {tradeType === 'BUY' ? 'Eksekusi Pembelian' : 'Eksekusi Penjualan'}
            </button>
          </form>
        </section>

        {/* Transaction History Card */}
        <section className="glass-card flex flex-col gap-sm" style={{ maxHeight: '280px', overflowY: 'auto' }}>
          <h3 className="card-title">Riwayat Aktivitas</h3>
          
          <div className="table-responsive">
            <table className="portfolio-table" style={{ fontSize: '12px' }}>
              <thead>
                <tr>
                  <th>Aksi</th>
                  <th>Aset</th>
                  <th>Jumlah</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map(tx => (
                  <tr key={tx.id}>
                    <td>
                      <span className={`status-badge ${tx.type === 'BELI' ? 'success' : tx.type === 'JUAL' ? 'error' : 'info'}`} style={{ fontSize: '9px', padding: '1px 5px' }}>
                        {tx.type}
                      </span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{tx.asset}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{tx.quantity.toFixed(2)}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                      {tx.type === 'REBALANCE' ? 'Rebalanced' : `Rp ${tx.total.toLocaleString('id-ID')}`}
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

export default Trading
