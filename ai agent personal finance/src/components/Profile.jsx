import React, { useState } from 'react'

function Profile({ profile, setProfile, targetAllocation }) {
  // Local States
  const [nameInput, setNameInput] = useState(profile.name)
  const [quizStep, setQuizStep] = useState(0) // 0 means not started, 1 to 5 are questions, 6 is results
  const [answers, setAnswers] = useState([])
  const [calculatedRisk, setCalculatedRisk] = useState('')

  // Questions Database
  const questions = [
    {
      q: 'Berapa lama Anda berencana menahan investasi Anda?',
      options: [
        { text: 'Kurang dari 1 tahun (Jangka Pendek)', score: 1 },
        { text: '1 hingga 5 tahun (Jangka Menengah)', score: 2 },
        { text: 'Lebih dari 5 tahun (Jangka Panjang)', score: 3 }
      ]
    },
    {
      q: 'Apa reaksi Anda jika nilai portofolio Anda mendadak turun 20% dalam sebulan?',
      options: [
        { text: 'Segera menjual semua aset untuk meminimalkan kerugian', score: 1 },
        { text: 'Menahan investasi dan menunggu pasar pulih kembali', score: 2 },
        { text: 'Membeli lebih banyak aset di harga diskon (DCA)', score: 3 }
      ]
    },
    {
      q: 'Berapa persen dari pendapatan bulanan Anda yang dialokasikan untuk investasi?',
      options: [
        { text: 'Kurang dari 10% pendapatan', score: 1 },
        { text: '10% hingga 30% pendapatan', score: 2 },
        { text: 'Lebih dari 30% pendapatan', score: 3 }
      ]
    },
    {
      q: 'Kategori aset investasi mana yang paling menarik minat Anda?',
      options: [
        { text: 'Kupon Obligasi Pemerintah (ORI/SBR) & Tunai yang stabil', score: 1 },
        { text: 'Kombinasi berimbang antara Saham, Emas, dan Surat Utang', score: 2 },
        { text: 'Saham pertumbuhan tinggi, Aset global, & Kripto', score: 3 }
      ]
    },
    {
      q: 'Apa tujuan utama dari aktivitas investasi Anda saat ini?',
      options: [
        { text: 'Menjaga keamanan modal pokok dari inflasi (Keamanan)', score: 1 },
        { text: 'Pertumbuhan aset stabil jangka menengah (Keseimbangan)', score: 2 },
        { text: 'Memaksimalkan akumulasi kekayaan jangka panjang (Agresif)', score: 3 }
      ]
    }
  ]

  const handleAnswerSelect = (score) => {
    const newAnswers = [...answers, score]
    setAnswers(newAnswers)

    if (quizStep < questions.length) {
      setQuizStep(prev => prev + 1)
    }

    // If it was the last question, calculate risk level
    if (newAnswers.length === questions.length) {
      const totalScore = newAnswers.reduce((a, b) => a + b, 0)
      let riskLevel = 'Moderat'
      if (totalScore <= 7) {
        riskLevel = 'Konservatif'
      } else if (totalScore >= 12) {
        riskLevel = 'Agresif'
      }
      setCalculatedRisk(riskLevel)
      setQuizStep(6) // Result stage
    }
  }

  const applyNewRiskProfile = () => {
    setProfile(prev => ({
      ...prev,
      riskTier: calculatedRisk
    }))
    // Reset Quiz
    setQuizStep(0)
    setAnswers([])
  }

  const handleUpdateName = (e) => {
    e.preventDefault()
    setProfile(prev => ({ ...prev, name: nameInput }))
  }

  const handleToggle = (key) => {
    setProfile(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <div className="grid-2">
      {/* Left Column: User Settings & WealthGuard Toggles */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* User Info Form */}
        <section className="glass-card">
          <h3 className="card-title">Profil Pengguna</h3>
          <p className="mono-label" style={{ fontSize: '10px', marginBottom: '16px' }}>Pengaturan akun pribadi Anda</p>
          
          <form onSubmit={handleUpdateName} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="form-group">
              <label className="mono-label">Nama Lengkap</label>
              <div className="form-input-container">
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ textAlign: 'left' }}
                  value={nameInput} 
                  onChange={e => setNameInput(e.target.value)} 
                />
              </div>
            </div>

            <div className="form-group">
              <label className="mono-label">Profil Risiko Aktif</label>
              <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                <span className={`status-badge ${profile.riskTier === 'Agresif' ? 'error' : profile.riskTier === 'Moderat' ? 'info' : 'success'}`} style={{ fontSize: '12px', padding: '6px 12px' }}>
                  {profile.riskTier}
                </span>
                <span className="legend-text" style={{ alignSelf: 'center' }}>
                  Target: Saham {targetAllocation(profile.riskTier).saham}%, Emas {targetAllocation(profile.riskTier).emas}%
                </span>
              </div>
            </div>

            <button type="submit" className="action-btn-primary" style={{ justifyContent: 'center' }}>
              Simpan Profil
            </button>
          </form>
        </section>

        {/* WealthGuard AI Security Switches */}
        <section className="glass-card">
          <h3 className="card-title" style={{ color: 'var(--color-secondary)' }}>
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <span>WealthGuard AI Security</span>
          </h3>
          <p className="mono-label" style={{ fontSize: '10px' }}>Perlindungan dana bertenaga AI</p>

          <div style={{ display: 'flex', flexDirection: 'column', marginTop: '12px' }}>
            <div className="toggle-setting-row">
              <div className="toggle-info">
                <span className="toggle-label">Auto-Shield Penipuan</span>
                <span className="toggle-desc">Mendeteksi aktivitas dompet aneh & memindai koin palsu otomatis.</span>
              </div>
              <label className="switch-control">
                <input 
                  type="checkbox" 
                  checked={profile.fraudShield} 
                  onChange={() => handleToggle('fraudShield')} 
                />
                <span className="switch-slider"></span>
              </label>
            </div>

            <div className="toggle-setting-row">
              <div className="toggle-info">
                <span className="toggle-label">Volatility Protection</span>
                <span className="toggle-desc">Mengubah alokasi obligasi secara dinamis saat terjadi krisis global.</span>
              </div>
              <label className="switch-control">
                <input 
                  type="checkbox" 
                  checked={profile.volatilityProtection} 
                  onChange={() => handleToggle('volatilityProtection')} 
                />
                <span className="switch-slider"></span>
              </label>
            </div>

            <div className="toggle-setting-row">
              <div className="toggle-info">
                <span className="toggle-label">Notifikasi Pintar</span>
                <span className="toggle-desc">Dapatkan saran rebalancing instan melalui notifikasi browser.</span>
              </div>
              <label className="switch-control">
                <input 
                  type="checkbox" 
                  checked={profile.smartAlerts} 
                  onChange={() => handleToggle('smartAlerts')} 
                />
                <span className="switch-slider"></span>
              </label>
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Risk Quiz System */}
      <section className="glass-card flex flex-col gap-sm">
        <h3 className="card-title">Kuis Toleransi Risiko</h3>
        <p className="mono-label" style={{ fontSize: '10px' }}>Hitung alokasi investasi ideal Anda</p>
        
        {quizStep === 0 && (
          <div className="quiz-container" style={{ textAlign: 'center', padding: '24px 0' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '64px', color: 'var(--color-primary)' }}>assignment</span>
            <p style={{ fontSize: '14px', lineHeight: '1.6', margin: '16px 0' }}>
              Jawab 5 pertanyaan singkat mengenai kesiapan keuangan Anda untuk menentukan profil target alokasi portofolio investasi yang tepat.
            </p>
            <button className="action-btn-primary" style={{ margin: '0 auto' }} onClick={() => setQuizStep(1)}>
              Mulai Kuis Risiko
            </button>
          </div>
        )}

        {quizStep > 0 && quizStep <= 5 && (
          <div className="quiz-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
              <span className="mono-label">Pertanyaan {quizStep} dari 5</span>
              <span>{Math.round((quizStep - 1) / 5 * 100)}% Selesai</span>
            </div>
            
            <div className="quiz-progress-bar">
              <div className="quiz-progress-fill" style={{ width: `${(quizStep - 1) / 5 * 100}%` }}></div>
            </div>

            <h4 className="quiz-question">{questions[quizStep - 1].q}</h4>

            <div className="quiz-options">
              {questions[quizStep - 1].options.map((opt, idx) => (
                <button 
                  key={idx} 
                  className="quiz-option-btn" 
                  onClick={() => handleAnswerSelect(opt.score)}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {quizStep === 6 && (
          <div className="quiz-container" style={{ textAlign: 'center' }}>
            <span className="material-symbols-outlined" style={{ fontSize: '64px', color: 'var(--color-secondary)' }}>task_alt</span>
            <h4 style={{ fontSize: '18px', fontWeight: 700, marginTop: '12px' }}>Kuis Selesai!</h4>
            
            <div style={{ background: 'var(--color-surface-container-low)', padding: '20px', borderRadius: 'var(--radius-lg)', margin: '16px 0', border: '1px solid rgba(255,255,255,0.05)' }}>
              <p className="mono-label" style={{ fontSize: '9px' }}>Rekomendasi Profil Risiko Anda:</p>
              <h5 style={{ fontSize: '24px', fontWeight: 700, color: 'var(--color-secondary)', margin: '8px 0' }}>
                {calculatedRisk}
              </h5>
              <p style={{ fontSize: '13px', color: 'var(--color-on-surface-variant)', lineHeight: '1.6' }}>
                {calculatedRisk === 'Konservatif' && 'Anda mengutamakan keamanan modal pokok. Alokasi dititikberatkan pada obligasi pemerintah dan kas guna menghindari gejolak saham.'}
                {calculatedRisk === 'Moderat' && 'Anda menyukai pertumbuhan investasi namun tetap berhati-hati. Campuran seimbang saham dan obligasi/emas membantu Anda bertumbuh stabil.'}
                {calculatedRisk === 'Agresif' && 'Anda mengejar imbal hasil jangka panjang yang maksimal dan bersedia menghadapi volatilitas ekstrim demi hasil yang optimal.'}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
              <button 
                className="sim-btn" 
                onClick={() => { setQuizStep(0); setAnswers([]); }}
              >
                Ulangi Kuis
              </button>
              <button 
                className="action-btn-primary" 
                onClick={applyNewRiskProfile}
              >
                Terapkan Profil
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default Profile
