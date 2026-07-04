import React, { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import AIAvisor from './components/AIAvisor'
import Trading from './components/Trading'
import Portfolio from './components/Portfolio'
import Profile from './components/Profile'

function App() {
  // Global States
  const [activeTab, setActiveTab] = useState('beranda')
  const [marketStatus, setMarketStatus] = useState('normal') // normal, bull, correction, crisis
  
  // User Profile State
  const [profile, setProfile] = useState({
    name: 'Budi Santoso',
    riskTier: 'Moderat', // Konservatif, Moderat, Agresif
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDOapsluMwCsNk5KKU1lqWHg4T9WCBBy682eHG3hsS_W7zP-2fsqFlj1ujsF3VEK55YSKtDZDmj8E5QXnoQw1k6OEv7sUHNZfptEg11Cf23DWzvFP1sE1KhKZk5KU9QdSwji38ZscU8bjF-6nwNEsPF74ft7kbDVyivR7ZckctzgF4MH1128UVA1J6-abHsyiTcnJxI8CJj47BXVVEzjQDVBVO7Z2Rz-n82aJOm842WNQW6D4lthvnVbTRRoH8kbfuyLhh4niqd74A',
    fraudShield: true,
    volatilityProtection: true,
    smartAlerts: false
  })

  // Simulated Portfolio Holdings
  // Starting Net Worth matches prototype: Rp 125.450.000
  // Shares: 45% = Rp 56.452.500
  // Gold: 30% = Rp 37.635.000
  // Bonds: 15% = Rp 18.817.500
  // Cash: 10% = Rp 12.545.000
  const [holdings, setHoldings] = useState({
    AAPL: 12,        // Apple (Stocks) - Approx Rp 2.950.000 per share = Rp 35.400.000
    TSLA: 8,         // Tesla (Stocks) - Approx Rp 2.631.562 per share = Rp 21.052.500
    EMAS: 31.3625,   // Gold - Approx Rp 1.200.000 per gram = Rp 37.635.000
    ORI25: 18.8175,  // Bonds - Approx Rp 1.000.000 per unit = Rp 18.817.500
    CASH: 12545000   // Cash - Rp 12.545.000
  })

  // Target Asset Allocations based on Risk Profile
  // Conservative: Stocks 15%, Gold 25%, Bonds 45%, Cash 15%
  // Moderate: Stocks 45%, Gold 30%, Bonds 15%, Cash 10%
  // Aggressive: Stocks 65%, Gold 15%, Bonds 10%, Cash 10%
  const getTargetAllocation = (tier) => {
    switch (tier) {
      case 'Konservatif':
        return { saham: 15, emas: 25, obligasi: 45, kas: 15 }
      case 'Moderat':
        return { saham: 45, emas: 30, obligasi: 15, kas: 10 }
      case 'Agresif':
        return { saham: 65, emas: 15, obligasi: 10, kas: 10 }
      default:
        return { saham: 45, emas: 30, obligasi: 15, kas: 10 }
    }
  }

  // Live Prices Ticker
  const [tickers, setTickers] = useState([
    { id: 'AAPL', name: 'Apple Inc.', category: 'saham', price: 2950000, change: 1.8 },
    { id: 'TSLA', name: 'Tesla Inc.', category: 'saham', price: 2631500, change: -2.4 },
    { id: 'EMAS', name: 'Emas Antam', category: 'emas', price: 1200000, change: 0.5 },
    { id: 'ORI25', name: 'Obligasi ORI25', category: 'obligasi', price: 1000000, change: 0.0 },
    { id: 'BTC', name: 'Bitcoin', category: 'kripto', price: 980000000, change: 4.2 }
  ])

  // Transaction Log
  const [transactions, setTransactions] = useState([
    { id: 1, type: 'BELI', asset: 'EMAS', quantity: 2, price: 1200000, total: 2400000, date: '2026-06-24 09:30', status: 'SUKSES' },
    { id: 2, type: 'BELI', asset: 'AAPL', quantity: 1, price: 2950000, total: 2950000, date: '2026-06-23 14:15', status: 'SUKSES' }
  ])

  // Chat History for AI Advisor
  const [chatHistory, setChatHistory] = useState([
    {
      id: 1,
      sender: 'ai',
      text: 'Halo! Saya WealthGuard AI, penasihat keuangan pribadi Anda. Saya menganalisis pasar secara real-time dan melindungi aset Anda dari ketidakstabilan. Apa yang ingin Anda tanyakan hari ini?'
    }
  ])

  // Dynamic price simulator effect (ticking prices every 4 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setTickers(prevTickers => {
        return prevTickers.map(ticker => {
          let changePercent = (Math.random() - 0.5) * 0.8; // random walk
          
          // Influence change based on market simulator status
          if (marketStatus === 'bull') {
            changePercent += 0.2; // positive drift
          } else if (marketStatus === 'correction') {
            changePercent -= 0.3; // negative drift
          } else if (marketStatus === 'crisis') {
            // High volatility, severe drops for high-risk assets
            if (ticker.category === 'saham' || ticker.category === 'kripto') {
              changePercent -= 1.2;
            } else if (ticker.category === 'emas') {
              changePercent += 0.4; // Gold is safe haven
            }
          }

          const newPrice = Math.max(1000, Math.round(ticker.price * (1 + changePercent / 100)));
          const accumulatedChange = parseFloat((ticker.change + changePercent).toFixed(2));
          return {
            ...ticker,
            price: newPrice,
            change: accumulatedChange
          };
        });
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [marketStatus]);

  // Calculated Portfolio Values
  const getAssetValues = () => {
    const aaplVal = holdings.AAPL * (tickers.find(t => t.id === 'AAPL')?.price || 2950000);
    const tslaVal = holdings.TSLA * (tickers.find(t => t.id === 'TSLA')?.price || 2631562);
    const emasVal = holdings.EMAS * (tickers.find(t => t.id === 'EMAS')?.price || 1200000);
    const oriVal = holdings.ORI25 * (tickers.find(t => t.id === 'ORI25')?.price || 1000000);
    const cashVal = holdings.CASH;

    const sahamTotal = aaplVal + tslaVal;
    const emasTotal = emasVal;
    const obligasiTotal = oriVal;
    const totalNetWorth = sahamTotal + emasTotal + obligasiTotal + cashVal;

    return {
      saham: sahamTotal,
      emas: emasTotal,
      obligasi: obligasiTotal,
      kas: cashVal,
      total: totalNetWorth,
      percentages: {
        saham: Math.round((sahamTotal / totalNetWorth) * 100),
        emas: Math.round((emasTotal / totalNetWorth) * 100),
        obligasi: Math.round((obligasiTotal / totalNetWorth) * 100),
        kas: Math.round((cashVal / totalNetWorth) * 100)
      }
    }
  }

  const assetValues = getAssetValues();

  // Handle Buy / Sell transactions in simulator
  const handleExecuteTrade = (type, assetId, quantity, price) => {
    const totalCost = quantity * price;

    if (type === 'BUY') {
      if (holdings.CASH < totalCost) return { success: false, message: 'Saldo kas tidak mencukupi.' };
      
      setHoldings(prev => ({
        ...prev,
        [assetId]: prev[assetId] + quantity,
        CASH: prev.CASH - totalCost
      }));

      const newTx = {
        id: Date.now(),
        type: 'BELI',
        asset: assetId,
        quantity,
        price,
        total: totalCost,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'SUKSES'
      };
      setTransactions(prev => [newTx, ...prev]);
      return { success: true, message: `Berhasil membeli ${quantity} ${assetId} seharga Rp ${totalCost.toLocaleString('id-ID')}` };
    } else {
      if (holdings[assetId] < quantity) return { success: false, message: 'Jumlah aset tidak mencukupi.' };
      
      setHoldings(prev => ({
        ...prev,
        [assetId]: prev[assetId] - quantity,
        CASH: prev.CASH + totalCost
      }));

      const newTx = {
        id: Date.now(),
        type: 'JUAL',
        asset: assetId,
        quantity,
        price,
        total: totalCost,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'SUKSES'
      };
      setTransactions(prev => [newTx, ...prev]);
      return { success: true, message: `Berhasil menjual ${quantity} ${assetId} seharga Rp ${totalCost.toLocaleString('id-ID')}` };
    }
  }

  // Handle auto-rebalancing execution (adjusts portfolio directly to target allocation)
  const handleAutoRebalance = () => {
    const target = getTargetAllocation(profile.riskTier);
    const total = assetValues.total;

    // Target values
    const targetSaham = (target.saham / 100) * total;
    const targetEmas = (target.emas / 100) * total;
    const targetObligasi = (target.obligasi / 100) * total;
    const targetKas = (target.kas / 100) * total;

    // Current values
    const currentAaplPrice = tickers.find(t => t.id === 'AAPL')?.price || 2950000;
    const currentTslaPrice = tickers.find(t => t.id === 'TSLA')?.price || 2631500;
    const currentEmasPrice = tickers.find(t => t.id === 'EMAS')?.price || 1200000;
    const currentOriPrice = tickers.find(t => t.id === 'ORI25')?.price || 1000000;

    // Approximate holdings split for AAPL and TSLA (let's say 60-40 split of target stock portion)
    const targetAaplVal = targetSaham * 0.6;
    const targetTslaVal = targetSaham * 0.4;

    const newAaplHoldings = parseFloat((targetAaplVal / currentAaplPrice).toFixed(4));
    const newTslaHoldings = parseFloat((targetTslaVal / currentTslaPrice).toFixed(4));
    const newEmasHoldings = parseFloat((targetEmas / currentEmasPrice).toFixed(4));
    const newOriHoldings = parseFloat((targetObligasi / currentOriPrice).toFixed(4));

    setHoldings({
      AAPL: newAaplHoldings,
      TSLA: newTslaHoldings,
      EMAS: newEmasHoldings,
      ORI25: newOriHoldings,
      CASH: Math.round(targetKas)
    });

    const newTx = {
      id: Date.now(),
      type: 'REBALANCE',
      asset: 'ALL',
      quantity: 1,
      price: 0,
      total: total,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'SUKSES'
    };
    setTransactions(prev => [newTx, ...prev]);
  }

  // Render Page Component dynamically based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'beranda':
        return (
          <Dashboard 
            assetValues={assetValues} 
            marketStatus={marketStatus} 
            tickers={tickers} 
            setActiveTab={setActiveTab}
          />
        )
      case 'advisor':
        return (
          <AIAvisor 
            chatHistory={chatHistory} 
            setChatHistory={setChatHistory} 
            marketStatus={marketStatus} 
            setMarketStatus={setMarketStatus}
            profile={profile}
            assetValues={assetValues}
          />
        )
      case 'trading':
        return (
          <Trading 
            tickers={tickers} 
            holdings={holdings} 
            transactions={transactions}
            onExecuteTrade={handleExecuteTrade}
          />
        )
      case 'portofolio':
        return (
          <Portfolio 
            assetValues={assetValues} 
            holdings={holdings} 
            tickers={tickers} 
            targetAllocation={getTargetAllocation(profile.riskTier)} 
            onRebalance={handleAutoRebalance}
          />
        )
      case 'profil':
        return (
          <Profile 
            profile={profile} 
            setProfile={setProfile} 
            targetAllocation={getTargetAllocation}
          />
        )
      default:
        return <Dashboard assetValues={assetValues} marketStatus={marketStatus} tickers={tickers} setActiveTab={setActiveTab} />
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Header */}
      <header className="app-header">
        <div className="user-profile">
          <div className="avatar-wrapper">
            <img className="avatar-img" src={profile.avatar} alt="Profil User" />
          </div>
          <div>
            <p className="profile-greeting">Selamat pagi,</p>
            <h1 className="profile-name">{profile.name}</h1>
          </div>
        </div>
        
        <div className="header-actions">
          {profile.fraudShield && (
            <div className="status-badge success" title="WealthGuard Active Shield">
              <span className="material-symbols-outlined" style={{ fontSize: '16px', fontVariationSettings: "'FILL' 1" }}>shield</span>
              <span>Guard ON</span>
            </div>
          )}
          <button className="icon-btn" onClick={() => setActiveTab('profil')} title="Notifikasi / Pengaturan">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      {/* Live Running Ticker */}
      <div className="ticker-container">
        <div className="ticker-wrap">
          <div className="ticker-move">
            {tickers.concat(tickers).map((ticker, index) => (
              <div key={index} className="ticker-item">
                <span className="ticker-name">{ticker.id}</span>
                <span className="ticker-price">Rp {ticker.price.toLocaleString('id-ID')}</span>
                <span className={`ticker-change ${ticker.change >= 0 ? 'trend-up' : 'trend-down'}`}>
                  {ticker.change >= 0 ? '+' : ''}{ticker.change}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Body */}
      <main className="app-container">
        {renderContent()}
      </main>

      {/* Bottom Navigation */}
      <nav className="bottom-nav">
        <button className={`nav-link ${activeTab === 'beranda' ? 'active' : ''}`} onClick={() => setActiveTab('beranda')}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'beranda' ? "'FILL' 1" : "'FILL' 0" }}>home</span>
          <span>Beranda</span>
        </button>
        
        <button className={`nav-link ${activeTab === 'advisor' ? 'active' : ''}`} onClick={() => setActiveTab('advisor')}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'advisor' ? "'FILL' 1" : "'FILL' 0" }}>smart_toy</span>
          <span>Penasihat AI</span>
        </button>

        <button className={`nav-link ${activeTab === 'trading' ? 'active' : ''}`} onClick={() => setActiveTab('trading')}>
          <div className="nav-link-trading-wrapper">
            <span className="material-symbols-outlined">swap_horiz</span>
          </div>
          <span>Trading</span>
        </button>

        <button className={`nav-link ${activeTab === 'portofolio' ? 'active' : ''}`} onClick={() => setActiveTab('portofolio')}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'portofolio' ? "'FILL' 1" : "'FILL' 0" }}>account_balance_wallet</span>
          <span>Portofolio</span>
        </button>

        <button className={`nav-link ${activeTab === 'profil' ? 'active' : ''}`} onClick={() => setActiveTab('profil')}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: activeTab === 'profil' ? "'FILL' 1" : "'FILL' 0" }}>person</span>
          <span>Profil</span>
        </button>
      </nav>
    </div>
  )
}

export default App
