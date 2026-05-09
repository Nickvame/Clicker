import React, { useState, useEffect } from 'react';
import Button from './components/Button';
import Counter from './components/Counter';
import Shop from './components/Shop';
import ClickEffect from './components/ClickEffect';
import InvestmentBar from './components/InvestmentBar';
import "./style/App.css";

const App = () => {
  // 1. Усі стани (States) на початку
  const [score, setScore] = useState(10000);
  const [multiplier, setMultiplier] = useState(1);
  const [autoClickPower, setAutoClickPower] = useState(0);
  const [clicks, setClicks] = useState([]);

  const [investment, setInvestment] = useState(0);
  const investmentTarget = 5000;
  const [globalBonus, setGlobalBonus] = useState(1);

  const [isBoostActive, setIsBoostActive] = useState(false);


  // 2. Логіка активації X2 Бусту
  const activateBoost = (duration) => {
    setIsBoostActive(true);
    setTimeout(() => {
      setIsBoostActive(false);
    }, duration);
  };

  // 3. Перевірка завершення інвестиції (+25%)
  useEffect(() => {
    if (investment >= investmentTarget && globalBonus === 1) {
      setGlobalBonus(1.25);
    }
  }, [investment, globalBonus]);


  // Універсальна функція для зарахування балів
  const processIncome = (basePower, e = null) => {
    const boostMultiplier = isBoostActive ? 2 : 1;
    const income = basePower * globalBonus * boostMultiplier;

    // Обов'язково використовуємо (prev) => prev + income, 
    // щоб автоклікер завжди бачив найсвіжіший рахунок
    setScore((prev) => Math.round(prev + income));

    // Якщо передали подію e (тобто це ручний клік мишкою), малюємо цифри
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

  // 4. ЛОГІКА АВТОКЛІКЕРА 
  useEffect(() => {
    if (autoClickPower > 0) {
      const interval = setInterval(() => {
        // Викликаємо спільну функцію, передаємо силу автокліку. 
        // Координати (e) не передаємо, тому анімації не буде.
        processIncome(autoClickPower);
      }, 1000);
      return () => clearInterval(interval);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoClickPower, globalBonus, isBoostActive]);

  // 6. Головна функція ручного кліку
  const handleClick = (e) => {
    // Передаємо силу ручного кліку та координати мишки
    processIncome(multiplier, e);
  };
  // 5. Логіка інвестування в шкалу
  const handleInvest = () => {
    if (score >= 100 && investment < investmentTarget) {
      setScore(score - 100);
      setInvestment(investment + 100);
    }
  };

  return (
    <div className={`app-container ${isBoostActive ? 'boost-active' : ''}`}>
      <InvestmentBar
        investment={investment}
        target={investmentTarget}
        onInvest={handleInvest}
      />

      <div className="left-side">
        <Counter value={score} autoClickPower={autoClickPower} />
      </div>

      <div className="center">
        {/* Передаємо оновлену функцію handleClick */}
        <Button onClick={handleClick} />
      </div>

      <div className="right-side">
        <Shop
          score={score}
          setScore={setScore}
          multiplier={multiplier}
          setMultiplier={setMultiplier}
          autoClickPower={autoClickPower}
          setAutoClickPower={setAutoClickPower}
          activateBoost={activateBoost}
          isBoostActive={isBoostActive}
        />
      </div>

      <ClickEffect clicks={clicks} />
    </div>
  );
};

export default App;   