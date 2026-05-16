import React from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const Shop = ({ 
  score, 
  setScore, 
  multiplier, 
  setMultiplier, 
  autoClickPower, 
  setAutoClickPower, 
  activateBoost, 
  isBoostActive,
  clickLvl,      // Приймаємо пропсом з App.jsx
  setClickLvl    // Приймаємо пропсом з App.jsx
}) => {
  // Усі інші хуки залишаються тут, бо вони потрібні тільки магазину
  const [autoLvl, setAutoLvl] = useLocalStorage('shop_autoLvl', 0);
  const [managerLvl, setManagerLvl] = useLocalStorage('shop_managerLvl', 0);
  const [spiceLvl, setSpiceLvl] = useLocalStorage('shop_spiceLvl', 0);
  const [boostCost, setBoostCost] = useLocalStorage('shop_boostCost', 1000);

  // Розрахунок цін
  const currentClickCost = Math.floor(10 * Math.pow(1.5, clickLvl - 1));
  const currentAutoCost = Math.floor(50 * Math.pow(1.5, autoLvl));
  const managerCost = Math.floor(500 * Math.pow(2, managerLvl));
  const spiceCost = Math.floor(300 * Math.pow(1.8, spiceLvl));

  // Універсальна функція покупки
  const buyUpgrade = (cost, action) => {
    if (score >= cost) {
      setScore(score - cost);
      action();
    } else {
      alert("Недостатньо коштів!");
    }
  };

  return (
    <div className="shop-container chalkboard"> {/* Додав клас chalkboard для стилю дошки */}
      <h2 className="shop-title">UPGRADE SHOP</h2>
      
      {/* 1. Золота лопатка */}
      <div className="shop-item">
        <span className='name'>Золота лопатка (Lvl {clickLvl})</span>
        <button onClick={() => buyUpgrade(currentClickCost, () => {
          setMultiplier(multiplier + 1);
          setClickLvl(clickLvl + 1); // Збільшуємо рівень, і бургер в App миттєво реагує!
        })}>Купити за: {currentClickCost}</button>
      </div>

      {/* 2. Авто-Гриль */}
      <div className="shop-item">
        <span className='name'>Авто-Гриль (Lvl {autoLvl})</span>
        <button onClick={() => buyUpgrade(currentAutoCost, () => {
          setAutoClickPower(autoClickPower + 5);
          setAutoLvl(autoLvl + 1);
        })}>Купити за: {currentAutoCost}</button>
      </div>

      {/* 3. Секретні Спеції */}
      <div className="shop-item">
        <span className='name'>Спеції (Lvl {spiceLvl})</span>
        <button onClick={() => buyUpgrade(spiceCost, () => {
          setAutoClickPower(prev => Math.floor(prev * 1.2) + 1);
          spiceLvl(spiceLvl + 1);
        })}>Купити за: {spiceCost}</button>
      </div>

      {/* 4. Менеджер */}
      <div className="shop-item">
        <span className='name'>Менеджер (Lvl {managerLvl})</span>
        <button onClick={() => buyUpgrade(managerCost, () => {
          setMultiplier(multiplier + 10);
          setManagerLvl(managerLvl + 1);
        })}>Купити за: {managerCost}</button>
      </div>

      {/* 5. Енергетик X2 */}
      <div className="shop-item">
        <span className='name'>Енергетик x2 (30 сек)</span>
        <button 
          className={isBoostActive ? 'active-boost' : ''}
          disabled={isBoostActive}
          onClick={() => buyUpgrade(boostCost, () => {
            activateBoost(30000);
            setBoostCost(prev => Math.floor(prev * 1.5));
          })}
        >
          {isBoostActive ? "ДІЄ!" : `Купити за: ${boostCost}`}
        </button>
      </div>
    </div>
  );
};

export default Shop;