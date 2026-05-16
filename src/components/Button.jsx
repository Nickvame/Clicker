import React from 'react';
// Імпортуємо 3 рівні бургерів
import burgaLvl1 from "../assets/images/icons/burger.png"; 
import burgaLvl2 from "../assets/images/icons/burger_lvl2.png"; // Твоя картинка з 2 котлетами
import burgaLvl3 from "../assets/images/icons/burger_lvl3.png"; // Твій епічний потрійний бургер

const Button = ({ onClick, spatulaLvl = 1 }) => {
  
  const getBurgerImage = () => {
    if (spatulaLvl >= 30) {
      return burgaLvl3; // 3 рівень (Рівень Золотої лопатки 30+)
    }
    if (spatulaLvl >= 15) {
      return burgaLvl2; // 2 рівень (Рівень Золотої лопатки 15-29)
    }
    return burgaLvl1; // Базовий бургер
  };

  const burgerClass = spatulaLvl >= 30 ? "burger-image burger-epic" : "burger-image";

  return (
    <button className="btn" onClick={onClick}>
      <img src={getBurgerImage()} className={burgerClass} alt="burger" />
    </button>
  );
};

export default Button;