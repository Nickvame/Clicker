import React, { useState, useEffect } from 'react';
import Button from './components/Button';
import Counter from './components/Counter';
import Shop from './components/Shop';
import ClickEffect from './components/ClickEffect';
import InvestmentBar from './components/InvestmentBar';
import Casino from './components/Casino'; 
import { useLocalStorage } from './hooks/useLocalStorage';
import "./style/App.css";

const App = () => {
  // Стані, які зберігаються
  const [score, setScore] = useLocalStorage('game_score', 1);
  const [multiplier, setMultiplier] = useLocalStorage('game_multiplier', 1);
  const [autoClickPower, setAutoClickPower] = useLocalStorage('game_autoPower', 0);
  const [investment, setInvestment] = useLocalStorage('game_investment', 0);
  const [globalBonus, setGlobalBonus] = useLocalStorage('game_globalBonus', 1);
  const [clickLvl, setClickLvl] = useLocalStorage('shop_clickLvl', 1);
  
  // ХУК ДЛЯ РІВНЯ ЛОПАТКИ (додаємо, щоб змінювати зовнішній вигляд бургера)
  const [spatulaLvl, setSpatulaLvl] = useLocalStorage('game_spatulaLvl', 1);

  // Тимчасові стани
  const [clicks, setClicks] = useState([]);
  const [isBoostActive, setIsBoostActive] = useState(false);
  const investmentTarget = 5000;

  // Стани для Мікро-Івенту (Боса)
  const [isEventActive, setIsEventActive] = useState(false);
  const [burgerHp, setBurgerHp] = useState(0);
  const [burgerMaxHp, setBurgerMaxHp] = useState(0);
  const [eventTimeLeft, setEventTimeLeft] = useState(0);
  const [currentReward, setCurrentReward] = useState(0);
  const [eventResult, setEventResult] = useState(null);

  // Тільки один стейт для відкриття вікна казино
  const [isCasinoOpen, setIsCasinoOpen] = useState(false);

  // Логіка активації X2 Бусту
  const activateBoost = (duration) => {
    setIsBoostActive(true);
    setTimeout(() => {
      setIsBoostActive(false);
    }, duration);
  };

  // Перевірка завершення інвестиції (+25%)
  useEffect(() => {
    if (investment >= investmentTarget && globalBonus === 1) {
      setGlobalBonus(1.25);
    }
  }, [investment, globalBonus, investmentTarget]);

  // ТАЙМЕР ДЛЯ БОСА
  useEffect(() => {
    if (!isEventActive) return;

    const timerInterval = setInterval(() => {
      setEventTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerInterval);
          setIsEventActive(false);
          setEventResult({ text: "⏰ Час вийшов! Мега-Бургер втік 🍔💨", type: "lose" });
          setTimeout(() => setEventResult(null), 4000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerInterval);
  }, [isEventActive]);

  // Універсальна функція для зарахування балів / шкоди босу
  const processIncome = (basePower, e = null) => {
    const boostMultiplier = isBoostActive ? 2 : 1;
    const income = basePower * globalBonus * boostMultiplier;

    if (isEventActive) {
      setBurgerHp((prevHp) => {
        if (prevHp <= 0) return 0; 
        const newHp = Math.max(0, prevHp - income);
        
        if (newHp === 0) {
          setIsEventActive(false);
          setScore((prevScore) => prevScore + currentReward);
          setEventResult({ 
            text: `🎉 ПЕРЕМОГА! Ти здолав Мега-Бургер! Нагорода: +${currentReward} балів!`, 
            type: "win" 
          });
          setTimeout(() => setEventResult(null), 4000);
        }
        return newHp;
      });
    } else {
      setScore((prev) => Math.round(prev + income));
    }

    if (e && e.pageX && e.pageY) {
      const newClick = {
        id: Date.now(),
        x: e.pageX,
        y: e.pageY,
        value: Math.floor(income)
      };
      setClicks((prev) => [...prev, newClick]);
      setTimeout(() => {
        setClicks((prev) => prev.filter((click) => click.id !== newClick.id));
      }, 800);
    }
  };

  // ЛОГІКА АВТОКЛІКЕРА
  useEffect(() => {
    if (autoClickPower > 0) {
      const interval = setInterval(() => {
        processIncome(autoClickPower);
      }, 1000);
      return () => clearInterval(interval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoClickPower, globalBonus, isBoostActive, isEventActive]);

  // Головна функція ручного кліку
  const handleClick = (e) => {
    processIncome(multiplier, e);

    if (!isEventActive && !isCasinoOpen && Math.random() < 0.03) {
      const bossHp = Math.round(multiplier * 25 + 100); 
      const reward = Math.round(bossHp * 1.5); 
      
      setBurgerHp(bossHp);
      setBurgerMaxHp(bossHp);
      setCurrentReward(reward); 
      setEventTimeLeft(12);
      setIsEventActive(true);
      setEventResult(null); 
    }
  };

  // Логіка інвестування в шкалу
  const handleInvest = () => {
    if (score >= 100 && investment < investmentTarget) {
      setScore(score - 100);
      setInvestment(investment + 100);
    }
  };

  return (
    <div className={`app-container ${isBoostActive ? 'boost-active' : ''} ${isEventActive ? 'event-active' : ''}`}>
      
      {/* ПЛАШКА СПОВІЩЕННЯ */}
      {eventResult && (
        <div className={`event-notification ${eventResult.type}`} style={{
          position: 'fixed', top: '100px', left: '50%', transform: 'translateX(-50%)', zIndex: 1000,
          backgroundColor: eventResult.type === 'win' ? '#2ed573' : '#ff4757', color: '#fff',
          padding: '12px 20px', borderRadius: '8px', fontWeight: 'bold', textAlign: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.3)', animation: 'pulse 0.3s ease-in-out', width: 'max-content', maxWidth: '90%'
        }}>
          {eventResult.text}
        </div>
      )}

      <InvestmentBar investment={investment} target={investmentTarget} onInvest={handleInvest} />

      {/* ЛІВА ЧАСТИНА: Рахунок + КНОПКА КАЗИНО */}
      <div className="left-side" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <Counter value={score} autoClickPower={autoClickPower} />
        
        {/* Кнопка відкриття */}
        <button onClick={() => setIsCasinoOpen(true)} className="casino-toggle-btn">
          🎰 Ігри на удачу
        </button>
      </div>

      <div className="center">
        {/* Інтерфейс Мега-Боса */}
        {isEventActive && (
          <div className="boss-ui" style={{ 
            position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)',
            marginBottom: '30px', width: 'max-content', textAlign: 'center'
          }}>
            <h3 style={{ color: '#ff4757', margin: '0 0 5px 0', animation: 'pulse 1s infinite', whiteSpace: 'nowrap' }}>
              🚨 МЕГА-БУРГЕР БОС! 🚨
            </h3>
            <div style={{ color: '#fff', fontWeight: 'bold', marginBottom: '5px' }}>Часу залишилось: {eventTimeLeft}с</div>
            <div className="hp-bar-bg" style={{ width: '200px', height: '15px', backgroundColor: '#333', borderRadius: '10px', margin: '0 auto', overflow: 'hidden', border: '2px solid #fff' }}>
              <div className="hp-bar-fill" style={{ width: `${(burgerHp / burgerMaxHp) * 100}%`, height: '100%', backgroundColor: '#ff4757', transition: 'width 0.1s ease' }}></div>
            </div>
            <div style={{ color: '#ff4757', fontSize: '12px', marginTop: '3px' }}>{burgerHp} / {burgerMaxHp} HP</div>
          </div>
        )}

        {/* ПЕРЕДАЄМО РІВЕНЬ ЛОПАТКИ В БАТТОН */}
        <Button onClick={handleClick} spatulaLvl={clickLvl} />
      </div>

      <div className="right-side">
        {/* ПЕРЕДАЄМО СТАН ТА СЕТТЕР У МАГАЗИН (щоб рівень лопатки синхронізувався і зберігався) */}
        <Shop
  score={score} setScore={setScore}
  multiplier={multiplier} setMultiplier={setMultiplier}
  autoClickPower={autoClickPower} setAutoClickPower={setAutoClickPower}
  activateBoost={activateBoost} isBoostActive={isBoostActive}
  clickLvl={clickLvl} setClickLvl={setClickLvl} // ПЕРЕДАЄМО СТАН СЮДИ
/>
      </div>

      {/* РЕНДЕР КОМПОНЕНТА КАЗИНО ЯКЩО ВІДКРИТО */}
      {isCasinoOpen && (
        <Casino 
          score={score} 
          setScore={setScore} 
          onClose={() => setIsCasinoOpen(false)} 
        />
      )}

      <ClickEffect clicks={clicks} />
    </div>
  );
};

export default App;