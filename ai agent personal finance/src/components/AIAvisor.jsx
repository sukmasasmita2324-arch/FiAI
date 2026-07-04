import React, { useState, useEffect, useRef } from 'react'

function AIAvisor({ chatHistory, setChatHistory, marketStatus, setMarketStatus, profile, assetValues }) {
  const [inputText, setInputText] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef(null)

  // Scroll to bottom of chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatHistory])

  // System reactions to Market Simulator changes
  const handleMarketChange = (newStatus) => {
    setMarketStatus(newStatus)
    setIsTyping(true)

    let responseText = ''
    switch (newStatus) {
      case 'bull':
        responseText = `📈 [SIMULASI PASAR BULLISH] Indikator pasar menunjukkan pertumbuhan yang sangat kuat. Saham-saham AS Anda seperti AAPL dan TSLA melesat tinggi. Rekomendasi WealthGuard AI: Ambil keuntungan sebagian (5-10%) dan konversikan ke Emas atau Kas untuk menyeimbangkan portofolio kembali ke target Anda.`
        break
      case 'normal':
        responseText = `✅ [PASAR KEMBALI NORMAL] Volatilitas pasar kembali stabil. Portofolio Anda berada dalam posisi seimbang dengan profil risiko Anda (${profile.riskTier}). Disarankan untuk terus menerapkan strategi dollar-cost averaging (DCA).`
        break
      case 'correction':
        responseText = `⚠️ [SIMULASI KOREKSI PASAR] Volatilitas global terpantau naik 35%. Saham AS Anda mengalami fluktuasi jangka pendek. Jangan panik! Aset Obligasi ORI25 dan Emas Anda bekerja dengan baik untuk meredam penurunan. Disarankan untuk membiarkan proteksi volatilitas berjalan.`
        break
      case 'crisis':
        responseText = `🚨 [SIMULASI KRISIS GLOBAL AKTIF] Bahaya! Volatilitas pasar melonjak tinggi. Saham dan Kripto mengalami tekanan jual masif. Proteksi WealthGuard AI Auto-Shield telah diaktifkan secara otomatis. Kami menyarankan pemindahan alokasi ke aset safe-haven (Emas) dan menahan aksi jual panik pada saham Anda.`
        break
      default:
        responseText = `Sistem pasar stabil.`
    }

    setTimeout(() => {
      setChatHistory(prev => [
        ...prev,
        {
          id: Date.now(),
          sender: 'ai',
          text: responseText
        }
      ])
      setIsTyping(false)
    }, 1000)
  }

  // Answer predefined quick questions
  const handleQuickQuestion = (question, replyKey) => {
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: question
    }

    setChatHistory(prev => [...prev, userMsg])
    setIsTyping(true)

    let aiReply = ''
    switch (replyKey) {
      case 'status':
        aiReply = `Shield Keamanan WealthGuard Anda saat ini dalam kondisi AKTIF (Guard ON). Kami memantau portofolio Anda secara terus-menerus. Fitur "Volatility Protection" aktif, yang berarti jika pasar memasuki fase Krisis, alokasi obligasi Anda akan diprioritaskan untuk mengunci imbal hasil.`
        break
      case 'allocation':
        aiReply = `Berdasarkan profil risiko Anda yang bertipe *${profile.riskTier}*, target alokasi optimal Anda adalah:
- Saham: ${profile.riskTier === 'Agresif' ? '65%' : profile.riskTier === 'Moderat' ? '45%' : '15%'} (Pertumbuhan tinggi)
- Emas: ${profile.riskTier === 'Agresif' ? '15%' : profile.riskTier === 'Moderat' ? '30%' : '25%'} (Pelindung inflasi)
- Obligasi: ${profile.riskTier === 'Agresif' ? '10%' : profile.riskTier === 'Moderat' ? '15%' : '45%'} (Penghasil kupon stabil)
- Tunai: ${profile.riskTier === 'Agresif' ? '10%' : profile.riskTier === 'Moderat' ? '10%' : '15%'} (Likuiditas darurat)

Alokasi Anda saat ini berada pada: Saham ${assetValues.percentages.saham}%, Emas ${assetValues.percentages.emas}%, Obligasi ${assetValues.percentages.obligasi}%, Tunai ${assetValues.percentages.kas}%.`
        break
      case 'rebalance':
        const diffSaham = assetValues.percentages.saham - (profile.riskTier === 'Agresif' ? 65 : profile.riskTier === 'Moderat' ? 45 : 15)
        if (Math.abs(diffSaham) <= 2) {
          aiReply = `Portofolio Anda saat ini sangat seimbang! Deviasi alokasi kurang dari 2%. Tidak perlu melakukan rebalancing saat ini. Lanjutkan investasi rutin bulanan Anda.`
        } else {
          aiReply = `Portofolio Anda mengalami penyimpangan (drift). Alokasi Saham Anda menyimpang sebesar ${diffSaham > 0 ? '+' : ''}${diffSaham}% dari target. Kami menyarankan untuk melakukan *Auto-Rebalancing* di tab Portofolio untuk menyelaraskan kembali alokasi aset Anda.`
        }
        break
      default:
        aiReply = `Saya dapat menganalisis portofolio Anda dan memberikan wawasan trading. Silakan gunakan tombol aksi cepat atau ketik pertanyaan Anda.`
    }

    setTimeout(() => {
      setChatHistory(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: aiReply
        }
      ])
      setIsTyping(false)
    }, 1200)
  }

  // Handle custom user questions
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: inputText
    }

    setChatHistory(prev => [...prev, userMsg])
    setInputText('')
    setIsTyping(true)

    // Analyze custom questions keywords
    let responseText = `Terima kasih atas pertanyaannya. Sebagai penasihat AI, saya melihat portofolio Anda senilai Rp ${assetValues.total.toLocaleString('id-ID')} saat ini aman. Pasar berada pada status ${marketStatus.toUpperCase()}. Silakan periksa tab Portofolio untuk memantau deviasi alokasi aset Anda.`

    const query = inputText.toLowerCase()
    if (query.includes('saham') || query.includes('beli') || query.includes('jual')) {
      responseText = `Untuk transaksi jual/beli saham seperti Apple (AAPL) atau Tesla (TSLA), Anda dapat menggunakan fitur Trading Simulator. Di sana Anda dapat melihat grafik harga live dan melakukan simulasi jual/beli menggunakan saldo kas Anda.`
    } else if (query.includes('emas') || query.includes('antam')) {
      responseText = `Emas Antam merupakan aset safe-haven yang sangat baik. Saat ini kepemilikan emas Anda bernilai sekitar Rp ${assetValues.emas.toLocaleString('id-ID')} (${assetValues.percentages.emas}% dari total portofolio). Emas berkinerja sangat baik ketika pasar memasuki fase krisis.`
    } else if (query.includes('obligasi') || query.includes('ori')) {
      responseText = `Obligasi ORI25 memberikan pendapatan kupon tetap yang aman karena dijamin oleh pemerintah. Ini adalah fondasi penting untuk meredam volatilitas portofolio Anda.`
    } else if (query.includes('rebalance') || query.includes('balancing')) {
      responseText = `Untuk menyelaraskan alokasi portofolio Anda ke target awal, silakan buka tab **Portofolio**. Di sana terdapat kalkulator rebalancing pintar yang dapat menghitung deviasi dan melakukan rebalance otomatis sekali klik.`
    }

    setTimeout(() => {
      setChatHistory(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'ai',
          text: responseText
        }
      ])
      setIsTyping(false)
    }, 1200)
  }

  return (
    <div className="chat-page">
      {/* Simulator Control Panel */}
      <section className="glass-card simulator-panel">
        <h4 className="mono-label" style={{ fontSize: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span className="material-symbols-outlined" style={{ fontSize: '14px' }}>tune</span>
          <span>Panel Simulator Krisis Pasar</span>
        </h4>
        <p style={{ fontSize: '12px', color: 'var(--color-on-surface-variant)' }}>
          Ubah status pasar global secara instan untuk melihat tanggapan protektif WealthGuard AI:
        </p>
        <div className="sim-btn-group">
          <button 
            className={`sim-btn bull ${marketStatus === 'bull' ? 'active' : ''}`}
            onClick={() => handleMarketChange('bull')}
          >
            Market Bull
          </button>
          <button 
            className={`sim-btn normal ${marketStatus === 'normal' ? 'active' : ''}`}
            onClick={() => handleMarketChange('normal')}
          >
            Normal
          </button>
          <button 
            className={`sim-btn correction ${marketStatus === 'correction' ? 'active' : ''}`}
            onClick={() => handleMarketChange('correction')}
          >
            Koreksi
          </button>
          <button 
            className={`sim-btn crisis ${marketStatus === 'crisis' ? 'active' : ''}`}
            onClick={() => handleMarketChange('crisis')}
          >
            Krisis Global
          </button>
        </div>
      </section>

      {/* Main Chatbox Card */}
      <section className="glass-card chat-box-card">
        {/* Chat History Area */}
        <div className="chat-history">
          {chatHistory.map(msg => (
            <div key={msg.id} className={`chat-message ${msg.sender}`}>
              {msg.text}
            </div>
          ))}
          {isTyping && (
            <div className="chat-message ai" style={{ opacity: 0.6, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="pulse-dot"></span>
              <span>WealthGuard AI sedang menganalisis data...</span>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Quick Question Options */}
        <div className="chat-quick-replies">
          <button className="quick-reply-btn" onClick={() => handleQuickQuestion('Bagaimana status proteksi saya?', 'status')}>
            🛡️ Cek Status Proteksi
          </button>
          <button className="quick-reply-btn" onClick={() => handleQuickQuestion('Berapa alokasi ideal saya?', 'allocation')}>
            📊 Alokasi Ideal Saya
          </button>
          <button className="quick-reply-btn" onClick={() => handleQuickQuestion('Apakah saya perlu rebalancing?', 'rebalance')}>
            ⚖️ Analisis Rebalance
          </button>
        </div>

        {/* Typing Input Form */}
        <form onSubmit={handleSubmit} className="chat-input-area">
          <input 
            type="text" 
            className="chat-input"
            placeholder="Tanyakan analisis aset atau rebalancing..."
            value={inputText}
            onChange={e => setInputText(e.target.value)}
          />
          <button type="submit" className="chat-send-btn">
            <span className="material-symbols-outlined">send</span>
          </button>
        </form>
      </section>
    </div>
  )
}

export default AIAvisor
