import React, { useState } from 'react' // Додали useState для роботи лічильника
import Button from './components/Button'
import Counter from './components/Counter' // Імпортуємо новий компонент лічильника
import "./style/App.css"

const App = () => {
  // Створюємо стан лічильника тут, щоб передавати його в інші файли
  const [count, setCount] = useState(0);

  // Функція, яка буде спрацьовувати при кліку на бургер
  const handleIncrease = () => {
    setCount(count + 1);
  };

  return (
    <div className="app-wrapper">
      {/* Передаємо поточне значення лічильника в компонент Counter */}
      <Counter value={count} />
      
      {/* Передаємо функцію кліку в компонент Button */}
      <Button onClick={handleIncrease} />
    </div>
  )
}

export default App