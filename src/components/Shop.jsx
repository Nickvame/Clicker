import React, { useState } from 'react';

const Shop = ({ 
  score, 
  setScore, 
  multiplier, 
  setMultiplier, 
  autoClickPower, 
  setAutoClickPower, 
  activateBoost, 
  isBoostActive 
}) => {
  // УСІ ХУКИ МАЮТЬ БУТИ ТУТ, НА ПОЧАТКУ
  const [clickLvl, setClickLvl] = useState(1);
  const [autoLvl, setAutoLvl] = useState(0);
  const [managerLvl, setManagerLvl] = useState(0);
  const [spiceLvl, setSpiceLvl] = useState(0);
  const [boostCost, setBoostCost] = useState(1000);

  // Розрахунок цін
  const currentClickCost = Math.floor(10 * Math.pow(1.5, clickLvl - 1));
  const currentAutoCost = Math.floor(0 * Math.pow(1.5, autoLvl));
  const managerCost = Math.floor(500 * Math.pow(2, managerLvl));
  const spiceCost = Math.floor(300 * Math.pow(1.8, spiceLvl));

  // Універсальна функція покупки (вже без хуків всередині)
  const buyUpgrade = (cost, action) => {
    if (score >= cost) {
      setScore(score - cost);
      action();
    } else {
      alert("Недостатньо коштів!");
    }
  };

  return (
    <div className="shop-container">
      <h2 className="shop-title">Upgrade Shop</h2>
      
      {/* 1. Золота лопатка */}
      <div className="shop-item">
        <span className='name'>Золота лопатка (Lvl {clickLvl})</span>
        <button onClick={() => buyUpgrade(currentClickCost, () => {
          setMultiplier(multiplier + 1);
          setClickLvl(clickLvl + 1);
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

      {/* 3. Секретні Спеції (множать силу автокліку) */}
      <div className="shop-item">
        <span className='name'>Спеції (Lvl {spiceLvl})</span>
        <button onClick={() => buyUpgrade(spiceCost, () => {
          setAutoClickPower(prev => Math.floor(prev * 1.2) + 1);
          setSpiceLvl(spiceLvl + 1);
        })}>Купити за: {spiceCost}</button>
      </div>

      {/* 4. Менеджер (дає +10 до кліку) */}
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