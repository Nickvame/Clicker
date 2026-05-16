import React, { useState } from 'react';

const Casino = ({ score, setScore, onClose }) => {
  const [activeTab, setActiveTab] = useState('roulette'); // 'roulette' або 'blackjack'
  const [casinoBet, setCasinoBet] = useState(100);
  const [casinoStatus, setCasinoStatus] = useState('');

  // --- СТАНІ ДЛЯ БЛЕКДЖЕКА ---
  const [inGame, setInGame] = useState(false);
  const [playerHand, setPlayerHand] = useState([]);
  const [dealerHand, setDealerHand] = useState([]);
  const [bjMessage, setBjMessage] = useState('Зроби ставку та натисни "Почати гру"');

  // Функція генерації випадкової карти (від 2 до 11)
  const getRandomCard = () => {
    const cards = [2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 11]; // 10, Валет, Дама, Король = 10; Туз = 11
    return cards[Math.floor(Math.random() * cards.length)];
  };

  // Обчислення суми карт у руці (з урахуванням м'якого Туза)
  const calculateHandValue = (hand) => {
    let value = hand.reduce((sum, card) => sum + card, 0);
    let aces = hand.filter(card => card === 11).length;
    
    // Якщо перебір, але є Тузи (11), рахуємо їх як 1
    while (value > 21 && aces > 0) {
      value -= 10;
      aces -= 1;
    }
    return value;
  };

  // --- ЛОГІКА РУЛЕТКИ ---
  const handlePlayRoulette = () => {
    if (score < casinoBet) {
      setCasinoStatus('❌ Недостатньо балів для ставки!');
      return;
    }

    setScore((prev) => prev - casinoBet);
    const rand = Math.random();
    let multiplierResult = 0;
    let message = '';

    if (rand < 0.50) {
      multiplierResult = 0;
      message = '😭 Програш! Спробуй ще раз.';
    } else if (rand < 0.75) {
      multiplierResult = 0.5;
      message = '🥈 Повернув половину ставки (x0.5)!';
    } else if (rand < 0.95) {
      multiplierResult = 2;
      message = '🔥 ПОДВОЄННЯ! Ти виграв (x2)!';
    } else {
      multiplierResult = 5;
      message = '👑 ДЖЕКПОТ!!! Шалений виграш (x5)!';
    }

    const winAmount = Math.round(casinoBet * multiplierResult);
    if (winAmount > 0) setScore((prev) => prev + winAmount);
    setCasinoStatus(`${message} (+${winAmount} балів)`);
  };

  // --- ЛОГІКА БЛЕКДЖЕКА ---
  const startBlackjack = () => {
    if (score < casinoBet) {
      setBjMessage('❌ Недостатньо балів для ставки!');
      return;
    }

    setScore((prev) => prev - casinoBet);

    const pFirst = getRandomCard();
    const pSecond = getRandomCard();
    const dFirst = getRandomCard();

    const pHand = [pFirst, pSecond];
    const dHand = [dFirst];

    setPlayerHand(pHand);
    setDealerHand(dHand);
    setInGame(true);

    const pValue = calculateHandValue(pHand);
    if (pValue === 21) {
      // Натуральний Блекджек!
      setInGame(false);
      const winAmount = Math.round(casinoBet * 2.5);
      setScore((prev) => prev + winAmount);
      setBjMessage(`🎉 БЛЕКДЖЕК! Чиста перемога! Отримано: +${winAmount} балів!`);
    } else {
      setBjMessage('Твій хід: Взяти карту чи Зупинитися?');
    }
  };

  const blackjackHit = () => {
    const newHand = [...playerHand, getRandomCard()];
    setPlayerHand(newHand);
    const value = calculateHandValue(newHand);

    if (value > 21) {
      setInGame(false);
      setBjMessage(`💥 Перебір (${value})! Ти програв ставку.`);
    }
  };

  const blackjackStand = () => {
    setInGame(false);
    let currentDealerHand = [...dealerHand];
    
    // Дилер добирає карти, поки у нього менше 17
    while (calculateHandValue(currentDealerHand) < 17) {
      currentDealerHand.push(getRandomCard());
    }
    setDealerHand(currentDealerHand);

    const pValue = calculateHandValue(playerHand);
    const dValue = calculateHandValue(currentDealerHand);

    if (dValue > 21) {
      const winAmount = casinoBet * 2;
      setScore((prev) => prev + winAmount);
      setBjMessage(`🥳 У дилера перебір (${dValue})! Ти виграв: +${winAmount} балів!`);
    } else if (pValue > dValue) {
      const winAmount = casinoBet * 2;
      setScore((prev) => prev + winAmount);
      setBjMessage(`🏆 Перемога! Твої очки: ${pValue} проти ${dValue} у дилера. +${winAmount} балів!`);
    } else if (pValue < dValue) {
      setBjMessage(`😢 Програш. Твої очки: ${pValue} проти ${dValue} у дилера.`);
    } else {
      // Нічия (Push) — повертаємо ставку
      setScore((prev) => prev + casinoBet);
      setBjMessage(`🤝 Нічия (${pValue} = ${dValue}). Ставку повернено.`);
    }
  };

  return (
    <div className="casino-overlay">
      <div className="casino-modal chalkboard">
        <button className="casino-close-btn" onClick={onClose}>❌</button>
        
        <h2>🎰 КАЗИНО БУРГЕР-ЛЕНД 🎰</h2>
        <p className="casino-balance">Твій баланс: <span>{score}</span> 🪙</p>

        {/* ВКЛАДКИ (TABS) */}
        <div className="casino-tabs" style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
          <button 
            disabled={inGame}
            onClick={() => { setActiveTab('roulette'); setCasinoStatus(''); }}
            className={`tab-btn ${activeTab === 'roulette' ? 'active-tab' : ''}`}
          >
            🎡 Рулетка
          </button>
          <button 
            disabled={inGame}
            onClick={() => { setActiveTab('blackjack'); }}
            className={`tab-btn ${activeTab === 'blackjack' ? 'active-tab' : ''}`}
          >
            🃏 Блекджек (21)
          </button>
        </div>
        
        {/* КОНТРОЛЬ СТАВКИ (Спільний для обох ігор, блокується під час партії в Блекджек) */}
        <div className="bet-control">
          <p>Обери ставку:</p>
          <div className="bet-buttons">
            <button disabled={inGame} onClick={() => setCasinoBet(50)} className={casinoBet === 50 ? 'active-bet' : ''}>50</button>
            <button disabled={inGame} onClick={() => setCasinoBet(100)} className={casinoBet === 100 ? 'active-bet' : ''}>100</button>
            <button disabled={inGame} onClick={() => setCasinoBet(500)} className={casinoBet === 500 ? 'active-bet' : ''}>500</button>
            <button disabled={inGame} onClick={() => setCasinoBet(Math.max(10, Math.floor(score / 2)))} className={casinoBet === Math.floor(score/2) ? 'active-bet' : ''}>50%</button>
          </div>
        </div>

        {/* --- ВМІСТ ВКЛАДКИ: РУЛЕТКА --- */}
        {activeTab === 'roulette' && (
          <div className="tab-content">
            <button className="casino-spin-btn" onClick={handlePlayRoulette}>
              🎰 Крутити Рулетку (Ставка: {casinoBet})
            </button>
            {casinoStatus && (
              <div className="casino-status-msg animate-pop">{casinoStatus}</div>
            )}
          </div>
        )}

        {/* --- ВМІСТ ВКЛАДКИ: БЛЕКДЖЕК --- */}
        {activeTab === 'blackjack' && (
          <div className="tab-content blackjack-board" style={{ background: 'rgba(0,0,0,0.2)', padding: '15px', borderRadius: '8px' }}>
            
            {/* Рука дилера */}
            <div className="bj-hand">
              <p style={{ color: '#aaa', fontSize: '14px' }}>Карти дилера:</p>
              <div style={{ fontSize: '1.5rem', margin: '5px 0', minHeight: '35px', letterSpacing: '5px' }}>
                {dealerHand.length > 0 ? dealerHand.join(' | ') : '—'}
                {inGame && ' | ❓'}
              </div>
              <p style={{ fontSize: '12px', color: '#ffca28' }}>Сума: {calculateHandValue(dealerHand)} {inGame && '+ ?'}</p>
            </div>

            <hr style={{ margin: '15px 0', opacity: 0.2 }} />

            {/* Рука гравця */}
            <div className="bj-hand">
              <p style={{ color: '#aaa', fontSize: '14px' }}>Твої карти:</p>
              <div style={{ fontSize: '1.5rem', margin: '5px 0', minHeight: '35px', color: '#fff', letterSpacing: '5px' }}>
                {playerHand.length > 0 ? playerHand.join(' | ') : '—'}
              </div>
              <p style={{ fontSize: '12px', color: '#ffca28' }}>Сума: {calculateHandValue(playerHand)}</p>
            </div>

            {/* Кнопки управління грою */}
            <div className="bj-controls" style={{ marginTop: '20px', display: 'flex', gap: '10px', justifyContent: 'center' }}>
              {!inGame ? (
                <button className="casino-spin-btn" onClick={startBlackjack}>
                  🃏 Грати на {casinoBet} балів
                </button>
              ) : (
                <>
                  <button className="bj-btn hit" onClick={blackjackHit} style={{ backgroundColor: '#ffb300', color: '#3e2723' }}>Ще карту (Hit)</button>
                  <button className="bj-btn stand" onClick={blackjackStand} style={{ backgroundColor: '#4caf50', color: '#fff' }}>Досить (Stand)</button>
                </>
              )}
            </div>

            <div className="casino-status-msg" style={{ marginTop: '15px', borderLeftColor: '#4caf50' }}>
              {bjMessage}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Casino;