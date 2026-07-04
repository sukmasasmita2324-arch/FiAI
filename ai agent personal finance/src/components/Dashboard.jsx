import React, { useState, useRef } from 'react'

function Dashboard({ assetValues, marketStatus, tickers, setActiveTab }) {
  // Local states
  const [chartTimeframe, setChartTimeframe] = useState('1B')
  const [showCompoundModal, setShowCompoundModal] = useState(false)
  const [showScannerModal, setShowScannerModal] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [scanSteps, setScanSteps] = useState([])
  const [hoverIndex, setHoverIndex] = useState(null)
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0, val: 0 })

  // Compound Calculator Form States
  const [calcMonthly, setCalcMonthly] = useState(1000000)
  const [calcRate, setCalcRate] = useState(10)
  const [calcYears, setCalcYears] = useState(5)
  const [calcResult, setCalcResult] = useState(null)

  // Chart Data based on timeframes
  const chartDataSets = {
    '1B': [
      120000000, 121500000, 119800000, 122000000, 123400000, 
      122800000, 124500000, 123900000, 124900000, 125450000
    ],
    '6B': [
      110000000, 112000000, 115000000, 113500000, 118000000, 
      120500000, 119000000, 122000000, 123500000, 125450000
    ],
    '1T': [
      98000000, 102000000, 105000000, 108000000, 106000000, 
      112000000, 115000000, 120000000, 122000000, 125450000
    ]
  }

  const currentDataset = chartDataSets[chartTimeframe]

  // Track hover coordinate inside custom SVG chart
  const svgRef = useRef(null)
  
  const handleMouseMove = (e) => {
    if (!svgRef.current) return
    const rect = svgRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const width = rect.width
    
    // 10 data points
    const step = width / 9
    const index = Math.min(9, Math.max(0, Math.round(x / step)))
    
    // Calculate vertical position (height is 150px)
    const points = currentDataset
    const minVal = Math.min(...points) * 0.98
    const maxVal = Math.max(...points) * 1.02
    const valRange = maxVal - minVal
    const yVal = points[index]
    const yPercent = (yVal - minVal) / valRange
    const yCoord = 150 - (yPercent * 110 + 20) // height is 150, padding 20

    setHoverIndex(index)
    setHoverPos({
      x: index * step,
      y: yCoord,
      val: yVal
    })
  }

  const handleMouseLeave = () => {
    setHoverIndex(null)
  }

  // Get SVG Path Coordinates
  const getSvgPath = (points) => {
    const minVal = Math.min(...points) * 0.98
    const maxVal = Math.max(...points) * 1.02
    const valRange = maxVal - minVal
    const width = 400
    const step = width / 9

    const coords = points.map((p, index) => {
      const x = index * step
      const yPercent = (p - minVal) / valRange
      const y = 150 - (yPercent * 110 + 20) // mapped to [20, 130] in Y
      return { x, y }
    })

    // Create bezier curve or line path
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
    
    const fillPath = `${d} L 400 150 L 0 150 Z`
    return { linePath: d, fillPath }
  }

  const { linePath, fillPath } = getSvgPath(currentDataset)

  // Crisis Meter Styling Parameters
  const getCrisisMeterProps = () => {
    switch (marketStatus) {
      case 'bull':
        return {
          offset: 62, // stroke-dashoffset out of 251.2
          color: 'var(--color-tertiary)',
          text: 'Bullish',
          desc: 'Pasar berkinerja sangat baik. Pengembalian saham meningkat pesat. Waktu yang baik untuk memanen keuntungan sebagian.',
          percentage: '75%'
        }
      case 'normal':
        return {
          offset: 175,
          color: 'var(--color-secondary)',
          text: 'Normal',
          desc: 'Volatilitas pasar global saat ini rendah. Kepercayaan institusional tetap stabil. Risiko berada pada tingkat yang wajar.',
          percentage: '30%'
        }
      case 'correction':
        return {
          offset: 110,
          color: 'var(--color-warning)',
          text: 'Koreksi',
          desc: 'Volatilitas pasar meningkat. Sentimen investor waspada terhadap indikator inflasi mikro. Penasihat AI merekomendasikan rebalancing.',
          percentage: '55%'
        }
      case 'crisis':
        return {
          offset: 25,
          color: 'var(--color-error)',
          text: 'Krisis!',
          desc: 'Tekanan jual tinggi pada aset berisiko. Emas bertindak sebagai pelindung nilai. WealthGuard AI mengaktifkan proteksi volatilitas otomatis.',
          percentage: '90%'
        }
      default:
        return {
          offset: 175,
          color: 'var(--color-secondary)',
          text: 'Normal',
          desc: 'Volatilitas pasar global saat ini rendah.',
          percentage: '30%'
        }
    }
  }

  const crisisProps = getCrisisMeterProps()

  // Simulated Fraud Scanner Execution
  const runFraudScanner = () => {
    setIsScanning(true)
    setShowScannerModal(true)
    setScanSteps([])

    const steps = [
      'Memindai ancaman jaringan & spoofing...',
      'Menganalisis alamat dompet & kustodian emas...',
      'Memvalidasi kontrak pintar & sertifikasi obligasi...',
      'Mengevaluasi paparan portofolio terhadap volatilitas...',
      'WealthGuard AI Shield Aktif: 0 Ancaman Ditemukan!'
    ]

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setScanSteps(prev => [...prev, step])
        if (idx === steps.length - 1) {
          setIsScanning(false)
        }
      }, (idx + 1) * 1200)
    })
  }

  // Compound Calculator logic
  const calculateCompoundInterest = (e) => {
    e.preventDefault()
    const P = 0
    const PMT = parseFloat(calcMonthly)
    const r = parseFloat(calcRate) / 100 / 12 // monthly interest rate
    const n = parseFloat(calcYears) * 12 // number of months
    
    // Formula Future Value of Annuity + Compound Interest of Principal
    // FV = P * (1 + r)^n + PMT * [((1 + r)^n - 1) / r]
    let fv = P * Math.pow(1 + r, n)
    if (r > 0) {
      fv += PMT * ((Math.pow(1 + r, n) - 1) / r) * (1 + r) // end/beginning period adjustment
    } else {
      fv += PMT * n
    }

    const totalInvested = P + (PMT * n)
    const interestEarned = fv - totalInvested

    setCalcResult({
      futureValue: Math.round(fv),
      totalInvested: Math.round(totalInvested),
      interestEarned: Math.max(0, Math.round(interestEarned))
    })
  }

  return (
    <>
      {/* Total Net Worth Card */}
      <section className="glass-card flex flex-col gap-sm">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 className="mono-label">Total Kekayaan Bersih</h2>
            <p className="networth-amt">Rp {assetValues.total.toLocaleString('id-ID')}</p>
          </div>
          <div className="trend-indicator trend-up">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>trending_up</span>
            <span>+2.4%</span>
          </div>
        </div>

        <div className="allocation-container">
          <div className="allocation-bar">
            <div className="alloc-segment saham" style={{ width: `${assetValues.percentages.saham}%` }}></div>
            <div className="alloc-segment emas" style={{ width: `${assetValues.percentages.emas}%` }}></div>
            <div className="alloc-segment obligasi" style={{ width: `${assetValues.percentages.obligasi}%` }}></div>
            <div className="alloc-segment kas" style={{ width: `${assetValues.percentages.kas}%` }}></div>
          </div>
          
          <div className="allocation-legend">
            <div className="legend-item">
              <span className="legend-dot saham"></span>
              <span className="legend-text">Saham ({assetValues.percentages.saham}%)</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot emas"></span>
              <span className="legend-text">Emas ({assetValues.percentages.emas}%)</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot obligasi"></span>
              <span className="legend-text">Obligasi ({assetValues.percentages.obligasi}%)</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot kas"></span>
              <span className="legend-text">Tunai ({assetValues.percentages.kas}%)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Grid: Crisis Meter & AI Insight */}
      <div className="grid-2">
        {/* Crisis Meter */}
        <section className="glass-card flex flex-col gap-xs">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <h3 className="card-title">Meter Krisis</h3>
            <div className="badge-live">
              <span className="pulse-dot"></span>
              <span>LIVE</span>
            </div>
          </div>
          
          <div className="crisis-meter-body">
            <div className="crisis-gauge-container">
              <svg className="gauge-svg" viewBox="0 0 96 96">
                <circle cx="48" cy="48" r="40" fill="transparent" stroke="var(--color-surface-container-highest)" strokeWidth="7" />
                <circle 
                  className="crisis-gauge-track"
                  cx="48" 
                  cy="48" 
                  r="40" 
                  fill="transparent" 
                  stroke={crisisProps.color} 
                  strokeWidth="7" 
                  strokeDasharray="251.2" 
                  strokeDashoffset={crisisProps.offset} 
                  strokeLinecap="round"
                />
              </svg>
              <div className="gauge-label" style={{ color: crisisProps.color }}>
                {crisisProps.text}
              </div>
            </div>
            <p className="crisis-desc">{crisisProps.desc}</p>
          </div>
        </section>

        {/* AI Daily Insight */}
        <section className="ai-insight-card">
          <div className="ai-title">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>smart_toy</span>
            <h3>Wawasan Harian AI</h3>
          </div>
          {marketStatus === 'normal' && (
            <p className="ai-quote">
              "Inflasi global mulai mereda. Imbal hasil tinggi di pendapatan tetap menunjukkan ini <strong style={{ color: 'var(--color-secondary)' }}>waktu yang tepat untuk rebalancing portofolio</strong>."
            </p>
          )}
          {marketStatus === 'bull' && (
            <p className="ai-quote">
              "Pasar ekuitas sedang mengalami reli yang kuat. Pertimbangkan untuk mengamankan keuntungan sebagian dan mengalokasikannya ke Emas pelindung nilai."
            </p>
          )}
          {marketStatus === 'correction' && (
            <p className="ai-quote">
              "Koreksi pasar wajar terjadi. Tetap tenang dan pertahankan kontribusi bulanan Anda. Aset Emas Anda membantu meredam kerugian."
            </p>
          )}
          {marketStatus === 'crisis' && (
            <p className="ai-quote">
              "Krisis pasar global aktif! WealthGuard Auto-Shield mengunci aset Anda dan menstabilkan obligasi. <strong style={{ color: 'var(--color-secondary)' }}>Hindari penjualan panik</strong>."
            </p>
          )}
          <button className="ai-action-btn" onClick={() => setActiveTab('advisor')}>
            <span>Konsultasi Strategi</span>
            <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>arrow_forward</span>
          </button>
        </section>
      </div>

      {/* Quick Actions Grid */}
      <section className="quick-actions-grid">
        <button className="quick-btn saham-as" onClick={() => setActiveTab('trading')}>
          <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>query_stats</span>
          <div>
            <span style={{ fontSize: '10px', textTransform: 'uppercase', opacity: 0.7, fontFamily: 'var(--font-mono)', display: 'block' }}>Trading</span>
            <span style={{ fontSize: '16px', fontWeight: 700 }}>Simulasi Pasar</span>
          </div>
        </button>
        
        <button className="quick-btn secondary-action" onClick={runFraudScanner}>
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>verified_user</span>
          <span>Scanner Penipuan</span>
        </button>
        
        <button className="quick-btn neutral-action" onClick={() => setShowCompoundModal(true)}>
          <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>auto_graph</span>
          <span>Bunga Majemuk Cerdas</span>
        </button>
      </section>

      {/* Interactive SVG Chart */}
      <section className="glass-card flex flex-col gap-sm">
        <div className="chart-header">
          <div>
            <h3 className="card-title">Performa Aset</h3>
            <p className="mono-label" style={{ fontSize: '10px' }}>Total nilai historis</p>
          </div>
          <div className="chart-tabs">
            {['1B', '6B', '1T'].map(tf => (
              <button 
                key={tf}
                className={`chart-tab ${chartTimeframe === tf ? 'active' : ''}`}
                onClick={() => setChartTimeframe(tf)}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <div className="chart-canvas-container">
          <svg 
            ref={svgRef}
            className="w-full h-full"
            style={{ width: '100%', height: '100%', cursor: 'crosshair' }}
            viewBox="0 0 400 150"
            preserveAspectRatio="none"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <defs>
              <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--color-tertiary)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--color-tertiary)" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Gradient Fill */}
            <path d={fillPath} fill="url(#chartGradient)" />
            {/* Stroke Line */}
            <path d={linePath} fill="none" stroke="var(--color-tertiary)" strokeWidth="3" strokeLinecap="round" />
            
            {/* Live pulsing dot at the last data point */}
            <circle cx="400" cy={currentDataset[currentDataset.length-1]} r="4" fill="var(--color-tertiary)" className="pulse-dot" />

            {/* Hover Tooltip circle & line */}
            {hoverIndex !== null && (
              <>
                <line x1={hoverPos.x} y1="0" x2={hoverPos.x} y2="150" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx={hoverPos.x} cy={hoverPos.y} r="6" fill="var(--color-secondary)" stroke="var(--color-background)" strokeWidth="2" />
              </>
            )}
          </svg>

          {/* Interactive Tooltip Overlay */}
          {hoverIndex !== null && (
            <div className="chart-tooltip">
              <p className="mono-label" style={{ fontSize: '9px' }}>Hari Ke-{hoverIndex * 3 + 3}</p>
              <p style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-secondary)' }}>
                Rp {hoverPos.val.toLocaleString('id-ID')}
              </p>
            </div>
          )}
        </div>

        <div className="chart-stats-grid">
          <div className="chart-stat-item">
            <span className="stat-label">Aset Terbaik</span>
            <span className="stat-value" style={{ color: 'var(--color-secondary)' }}>Emas Antam</span>
          </div>
          <div className="chart-stat-item">
            <span className="stat-label">Volatilitas</span>
            <span className="stat-value" style={{ color: 'var(--color-primary)' }}>Rendah</span>
          </div>
          <div className="chart-stat-item">
            <span className="stat-label">Dividen Pasif</span>
            <span className="stat-value" style={{ color: 'var(--color-tertiary)' }}>Rp 850rb</span>
          </div>
        </div>
      </section>

      {/* Fraud Scanner Modal */}
      {showScannerModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ textAlign: 'center' }}>
            <div className="modal-header">
              <h3 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="material-symbols-outlined" style={{ color: 'var(--color-secondary)' }}>security</span>
                <span>WealthGuard Fraud Scanner</span>
              </h3>
              <button className="modal-close-btn" disabled={isScanning} onClick={() => setShowScannerModal(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            
            {/* Animated Radar Radar Panel */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '24px 0' }}>
              <div 
                style={{ 
                  width: '120px', 
                  height: '120px', 
                  borderRadius: '50%', 
                  border: `2px solid ${isScanning ? 'var(--color-secondary)' : 'var(--color-outline-variant)'}`, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyCenter: 'center',
                  position: 'relative',
                  background: 'rgba(64,229,108,0.03)',
                  animation: isScanning ? 'pulse-live 1.5s infinite ease-in-out' : 'none'
                }}
              >
                <span 
                  className="material-symbols-outlined" 
                  style={{ 
                    fontSize: '60px', 
                    color: isScanning ? 'var(--color-secondary)' : 'var(--color-outline)',
                    margin: 'auto'
                  }}
                >
                  radar
                </span>
              </div>
              <p style={{ marginTop: '16px', fontWeight: 600, fontSize: '15px' }}>
                {isScanning ? 'Memindai Portofolio Anda...' : 'Pemindaian Selesai!'}
              </p>
            </div>

            {/* Scan Steps Checklist */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: 'var(--radius-md)' }}>
              {scanSteps.map((step, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px' }}>
                  {idx === scanSteps.length - 1 && isScanning ? (
                    <span className="pulse-dot"></span>
                  ) : (
                    <span className="material-symbols-outlined" style={{ color: 'var(--color-secondary)', fontSize: '16px' }}>check_circle</span>
                  )}
                  <span style={{ color: idx === 4 ? 'var(--color-secondary)' : 'var(--color-on-background)', fontWeight: idx === 4 ? 700 : 400 }}>
                    {step}
                  </span>
                </div>
              ))}
            </div>

            {!isScanning && (
              <button 
                className="action-btn-primary" 
                style={{ width: '100%', marginTop: '16px', justifyContent: 'center' }} 
                onClick={() => setShowScannerModal(false)}
              >
                Tutup Shield
              </button>
            )}
          </div>
        </div>
      )}

      {/* Smart Compound Interest Calculator Modal */}
      {showCompoundModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Kalkulator Bunga Majemuk Cerdas</h3>
              <button className="modal-close-btn" onClick={() => { setShowCompoundModal(false); setCalcResult(null); }}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={calculateCompoundInterest} className="flex flex-col gap-sm" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="form-group">
                <label className="mono-label">Kontribusi Bulanan</label>
                <div className="form-input-container">
                  <span className="form-input-suffix">Rp</span>
                  <input 
                    type="number" 
                    className="form-input" 
                    value={calcMonthly} 
                    onChange={e => setCalcMonthly(e.target.value)} 
                    required 
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '16px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="mono-label">Bunga Setahun (%)</label>
                  <div className="form-input-container">
                    <input 
                      type="number" 
                      step="0.1"
                      className="form-input" 
                      value={calcRate} 
                      onChange={e => setCalcRate(e.target.value)} 
                      required 
                    />
                    <span className="form-input-suffix">%</span>
                  </div>
                </div>

                <div className="form-group" style={{ flex: 1 }}>
                  <label className="mono-label">Durasi (Tahun)</label>
                  <div className="form-input-container">
                    <input 
                      type="number" 
                      className="form-input" 
                      value={calcYears} 
                      onChange={e => setCalcYears(e.target.value)} 
                      required 
                    />
                    <span className="form-input-suffix">Th</span>
                  </div>
                </div>
              </div>

              <button type="submit" className="action-btn-primary" style={{ justifyContent: 'center' }}>
                Hitung Proyeksi
              </button>
            </form>

            {/* Project Summary Result */}
            {calcResult && (
              <div className="trade-calc-summary" style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h4 style={{ fontWeight: 700, borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>Proyeksi Masa Depan:</h4>
                <div className="summary-row">
                  <span>Total Dana Diinvestasikan:</span>
                  <span style={{ fontWeight: 600 }}>Rp {calcResult.totalInvested.toLocaleString('id-ID')}</span>
                </div>
                <div className="summary-row">
                  <span>Akumulasi Bunga:</span>
                  <span style={{ color: 'var(--color-secondary)', fontWeight: 600 }}>Rp {calcResult.interestEarned.toLocaleString('id-ID')}</span>
                </div>
                
                {/* Visual Ratio Indicator */}
                <div style={{ height: '8px', background: 'var(--color-surface-container-highest)', borderRadius: 'var(--radius-full)', overflow: 'hidden', display: 'flex', marginTop: '6px' }}>
                  <div style={{ background: 'var(--color-primary)', width: `${(calcResult.totalInvested / calcResult.futureValue) * 100}%` }}></div>
                  <div style={{ background: 'var(--color-secondary)', width: `${(calcResult.interestEarned / calcResult.futureValue) * 100}%` }}></div>
                </div>
                
                <div className="summary-row total">
                  <span>Estimasi Total Hasil:</span>
                  <span style={{ color: 'var(--color-secondary)', fontSize: '16px', fontWeight: 700 }}>
                    Rp {calcResult.futureValue.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default Dashboard
