import React from 'react';

const Counter = ({ value, autoClickPower }) => {
  return (
    <div className="counter-board">
      <span className="label">Бургерів зроблено</span>
      <div className="value">
        {value.toLocaleString()}
      </div>
      {autoClickPower > 0 && (
        <div className="auto-income">
          +{autoClickPower} / сек
        </div>
      )}
    </div>
  );
};

export default Counter;