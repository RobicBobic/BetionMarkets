import React, { useState } from 'react';
import { Wallet, ExternalLink, X } from 'lucide-react';
import './App.css';

function App() {
  const [connected, setConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [showBetModal, setShowBetModal] = useState(false);
  const [selectedBet, setSelectedBet] = useState(null);
  const [betAmount, setBetAmount] = useState('');

  const connectWallet = () => {
    const address = '7xKX...' + Math.random().toString(36).substring(2, 6);
    setWalletAddress(address);
    setConnected(true);
  };

  const openBetModal = (bet, type) => {
    setSelectedBet({ ...bet, type });
    setShowBetModal(true);
  };

  const closeBetModal = () => {
    setShowBetModal(false);
    setSelectedBet(null);
    setBetAmount('');
  };

  const placeBet = () => {
    if (!connected) {
      alert('Please connect your wallet first!');
      return;
    }
    if (!betAmount || betAmount <= 0) {
      alert('Please enter a valid bet amount!');
      return;
    }
    alert(`Bet placed! ${betAmount} SOL on ${selectedBet.type.toUpperCase()} for "${selectedBet.title}"`);
    closeBetModal();
  };

  const memecoinBets = [
    {
      id: 1,
      title: 'Will PEPE pump 50% in 24h?',
      yesOdds: '2.5x',
      noOdds: '1.6x',
      pool: '450 SOL',
      deadline: '1 day',
      chart: 'https://dexscreener.com/solana/pepe'
    },
    {
      id: 2,
      title: 'BONK to reach $0.00005 this week?',
      yesOdds: '3.2x',
      noOdds: '1.4x',
      pool: '320 SOL',
      deadline: '5 days',
      chart: 'https://dexscreener.com/solana/bonk'
    },
    {
      id: 3,
      title: 'WIF moon 100% in 48 hours?',
      yesOdds: '4.5x',
      noOdds: '1.2x',
      pool: '280 SOL',
      deadline: '2 days',
      chart: 'https://dexscreener.com/solana/wif'
    },
    {
      id: 4,
      title: 'DOGE hit $0.20 this month?',
      yesOdds: '2.8x',
      noOdds: '1.5x',
      pool: '520 SOL',
      deadline: '28 days',
      chart: 'https://dexscreener.com/solana/doge'
    },
    {
      id: 5,
      title: 'SHIB burn 10% supply this quarter?',
      yesOdds: '5.0x',
      noOdds: '1.1x',
      pool: '190 SOL',
      deadline: '3 months',
      chart: 'https://dexscreener.com/solana/shib'
    },
    {
      id: 6,
      title: 'FLOKI explode 200% in 7 days?',
      yesOdds: '6.2x',
      noOdds: '1.08x',
      pool: '145 SOL',
      deadline: '1 week',
      chart: 'https://dexscreener.com/solana/floki'
    },
    {
      id: 7,
      title: 'Will MYRO reach $1 this quarter?',
      yesOdds: '4.0x',
      noOdds: '1.3x',
      pool: '210 SOL',
      deadline: '2 months',
      chart: 'https://dexscreener.com/solana/myro'
    },
    {
      id: 8,
      title: 'SAMO pump 200% this year?',
      yesOdds: '3.5x',
      noOdds: '1.4x',
      pool: '175 SOL',
      deadline: '60 days',
      chart: 'https://dexscreener.com/solana/samo'
    },
    {
      id: 9,
      title: 'BRETT hit $0.50 in 30 days?',
      yesOdds: '5.5x',
      noOdds: '1.1x',
      pool: '230 SOL',
      deadline: '1 month',
      chart: 'https://dexscreener.com/solana/brett'
    },
    {
      id: 10,
      title: 'MOODENG reach $0.10 soon?',
      yesOdds: '3.8x',
      noOdds: '1.35x',
      pool: '165 SOL',
      deadline: '2 weeks',
      chart: 'https://dexscreener.com/solana/moodeng'
    },
    {
      id: 11,
      title: 'WOJAK moon 500% this month?',
      yesOdds: '7.5x',
      noOdds: '1.05x',
      pool: '95 SOL',
      deadline: '25 days',
      chart: 'https://dexscreener.com/solana/wojak'
    },
    {
      id: 12,
      title: 'TURBO hit new ATH this week?',
      yesOdds: '4.2x',
      noOdds: '1.25x',
      pool: '340 SOL',
      deadline: '6 days',
      chart: 'https://dexscreener.com/solana/turbo'
    },
    {
      id: 13,
      title: 'POPCAT reach $5 this quarter?',
      yesOdds: '3.0x',
      noOdds: '1.5x',
      pool: '410 SOL',
      deadline: '75 days',
      chart: 'https://dexscreener.com/solana/popcat'
    }
  ];

  const politicalBets = [
    {
      id: 14,
      title: 'Bitcoin hit $150k by year end?',
      yesOdds: '2.8x',
      noOdds: '1.6x',
      pool: '890 SOL',
      deadline: '2 months'
    },
    {
      id: 15,
      title: 'Solana flip Ethereum in TVL?',
      yesOdds: '4.5x',
      noOdds: '1.3x',
      pool: '620 SOL',
      deadline: '6 months'
    },
    {
      id: 16,
      title: 'SEC approve Solana ETF this year?',
      yesOdds: '3.2x',
      noOdds: '1.45x',
      pool: '740 SOL',
      deadline: '90 days'
    },
    {
      id: 17,
      title: 'US recession declared in 2025?',
      yesOdds: '3.5x',
      noOdds: '1.4x',
      pool: '980 SOL',
      deadline: '6 months'
    },
    {
      id: 18,
      title: 'XRP win SEC lawsuit appeal?',
      yesOdds: '2.4x',
      noOdds: '1.7x',
      pool: '530 SOL',
      deadline: '45 days'
    },
    {
      id: 19,
      title: 'Cardano launch smart contracts V2?',
      yesOdds: '3.0x',
      noOdds: '1.5x',
      pool: '380 SOL',
      deadline: '4 months'
    },
    {
      id: 20,
      title: 'Any country adopt Bitcoin as legal tender?',
      yesOdds: '5.0x',
      noOdds: '1.2x',
      pool: '290 SOL',
      deadline: '6 months'
    },
    {
      id: 21,
      title: 'Binance face regulatory shutdown?',
      yesOdds: '6.5x',
      noOdds: '1.1x',
      pool: '210 SOL',
      deadline: '1 year'
    },
    {
      id: 22,
      title: 'DeFi TVL reach $200B this year?',
      yesOdds: '3.8x',
      noOdds: '1.35x',
      pool: '455 SOL',
      deadline: '3 months'
    },
    {
      id: 23,
      title: 'Ethereum reach $8000 this year?',
      yesOdds: '3.5x',
      noOdds: '1.4x',
      pool: '685 SOL',
      deadline: '70 days'
    },
    {
      id: 24,
      title: 'AI tokens outperform memecoins?',
      yesOdds: '2.2x',
      noOdds: '1.8x',
      pool: '310 SOL',
      deadline: '3 months'
    },
    {
      id: 25,
      title: 'Major bank launch crypto custody?',
      yesOdds: '2.6x',
      noOdds: '1.65x',
      pool: '420 SOL',
      deadline: '90 days'
    },
    {
      id: 26,
      title: 'Bitcoin ETF inflows exceed $10B in 2025?',
      yesOdds: '2.3x',
      noOdds: '1.75x',
      pool: '720 SOL',
      deadline: '4 months'
    },
    {
      id: 27,
      title: 'New L1 blockchain enter top 10?',
      yesOdds: '4.8x',
      noOdds: '1.25x',
      pool: '340 SOL',
      deadline: '5 months'
    },
    {
      id: 28,
      title: 'Will NFT market recover in 2025?',
      yesOdds: '3.3x',
      noOdds: '1.5x',
      pool: '265 SOL',
      deadline: '6 months'
    },
    {
      id: 29,
      title: 'Crypto regulations stricter by end of year?',
      yesOdds: '2.1x',
      noOdds: '1.9x',
      pool: '580 SOL',
      deadline: '8 months'
    },
    {
      id: 30,
      title: 'Major tech company adopt Bitcoin treasury?',
      yesOdds: '5.5x',
      noOdds: '1.15x',
      pool: '410 SOL',
      deadline: '1 year'
    }
  ];

  const hotBets = [memecoinBets[0], politicalBets[3], memecoinBets[2]];

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="logo-container">
            <div className="logo-icon">
              <img src="/betion-logo.png" alt="Betion" style={{ width: '35px', height: '35px', borderRadius: '8px' }} />
            </div>
            <div className="logo-text">
              <h1>Betion</h1>
              <p>Solana Prediction Markets</p>
            </div>
          </div>
          
          <nav className="nav">
            <a href="https://x.com/BetionMarkets" target="_blank" rel="noopener noreferrer" className="twitter-link">
              <X size={20} />
              <span>Follow us</span>
            </a>
            <button 
              className={`connect-wallet-btn ${connected ? 'connected' : ''}`}
              onClick={connectWallet}
            >
              <Wallet size={18} />
              {connected ? walletAddress : 'Connect Wallet'}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <h2 className="hero-title">Bet On What You Know</h2>
        <p className="hero-subtitle">
          Trade prediction markets on memecoins, crypto trends, and politics. Powered by Solana.
        </p>
        <div className="stats">
          <div className="stat">
            <h3>$8.4M+</h3>
            <p>Total Volume</p>
          </div>
          <div className="stat">
            <h3>12.5K+</h3>
            <p>Active Traders</p>
          </div>
          <div className="stat">
            <h3>2,400+</h3>
            <p>Live Markets</p>
          </div>
        </div>
      </section>

      {/* Hot Bets */}
      <section className="section">
        <h2 className="section-title">Hot Bets Right Now</h2>
        <div className="bets-grid">
          {hotBets.map(bet => (
            <div key={bet.id} className="bet-card hot">
              <div className="bet-header">
                <h3>{bet.title}</h3>
                <span className="hot-badge">HOT</span>
              </div>
              <div className="bet-info">
                <div className="info-row">
                  <span>Pool:</span>
                  <span className="pool-amount">{bet.pool}</span>
                </div>
                <div className="info-row">
                  <span>Deadline:</span>
                  <span>{bet.deadline}</span>
                </div>
              </div>
              <div className="bet-actions">
                <button 
                  className="bet-btn yes"
                  onClick={() => openBetModal(bet, 'yes')}
                >
                  YES {bet.yesOdds}
                </button>
                <button 
                  className="bet-btn no"
                  onClick={() => openBetModal(bet, 'no')}
                >
                  NO {bet.noOdds}
                </button>
              </div>
              {bet.chart && (
                <a 
                  href={bet.chart} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="chart-btn"
                >
                  <ExternalLink size={14} />
                  View Chart
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Memecoin Markets */}
      <section className="section">
        <h2 className="section-title">Memecoin Markets</h2>
        <div className="bets-grid">
          {memecoinBets.map(bet => (
            <div key={bet.id} className="bet-card">
              <h3>{bet.title}</h3>
              <div className="bet-info">
                <div className="info-row">
                  <span>Pool:</span>
                  <span className="pool-amount">{bet.pool}</span>
                </div>
                <div className="info-row">
                  <span>Deadline:</span>
                  <span>{bet.deadline}</span>
                </div>
              </div>
              <div className="bet-actions">
                <button 
                  className="bet-btn yes"
                  onClick={() => openBetModal(bet, 'yes')}
                >
                  YES {bet.yesOdds}
                </button>
                <button 
                  className="bet-btn no"
                  onClick={() => openBetModal(bet, 'no')}
                >
                  NO {bet.noOdds}
                </button>
              </div>
              <a 
                href={bet.chart} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="chart-btn"
              >
                <ExternalLink size={14} />
                View Chart
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Crypto & Politics Markets */}
      <section className="section">
        <h2 className="section-title">Crypto & Politics</h2>
        <div className="bets-grid">
          {politicalBets.map(bet => (
            <div key={bet.id} className="bet-card">
              <h3>{bet.title}</h3>
              <div className="bet-info">
                <div className="info-row">
                  <span>Pool:</span>
                  <span className="pool-amount">{bet.pool}</span>
                </div>
                <div className="info-row">
                  <span>Deadline:</span>
                  <span>{bet.deadline}</span>
                </div>
              </div>
              <div className="bet-actions">
                <button 
                  className="bet-btn yes"
                  onClick={() => openBetModal(bet, 'yes')}
                >
                  YES {bet.yesOdds}
                </button>
                <button 
                  className="bet-btn no"
                  onClick={() => openBetModal(bet, 'no')}
                >
                  NO {bet.noOdds}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bet Modal */}
      {showBetModal && (
        <div className="modal-overlay" onClick={closeBetModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeBetModal}>
              <X size={24} />
            </button>
            <h2>Place Your Bet</h2>
            <div className="modal-content">
              <p className="bet-question">{selectedBet.title}</p>
              <div className="bet-choice">
                <span>Betting on:</span>
                <span className={`choice ${selectedBet.type}`}>
                  {selectedBet.type.toUpperCase()}
                </span>
              </div>
              <div className="odds-display">
                <span>Odds:</span>
                <span className="odds">
                  {selectedBet.type === 'yes' ? selectedBet.yesOdds : selectedBet.noOdds}
                </span>
              </div>
              <input
                type="number"
                placeholder="Enter SOL amount"
                value={betAmount}
                onChange={(e) => setBetAmount(e.target.value)}
                className="bet-input"
                min="0"
                step="0.1"
              />
              {betAmount && (
                <div className="potential-return">
                  <span>Potential Return:</span>
                  <span className="return-amount">
                    {(parseFloat(betAmount) * parseFloat(
                      selectedBet.type === 'yes' ? selectedBet.yesOdds : selectedBet.noOdds
                    )).toFixed(2)} SOL
                  </span>
                </div>
              )}
              <button className="place-bet-btn" onClick={placeBet}>
                Place Bet
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Betion. Trade responsibly. Powered by Solana.</p>
      </footer>
    </div>
  );
}

export default App;