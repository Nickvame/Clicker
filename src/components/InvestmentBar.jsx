import React from 'react';

const InvestmentBar = ({ investment, target, onInvest }) => {
  const progress = (investment / target) * 100;

  return (
    <div className="top-bar">
      <div className="progress-container" onClick={onInvest}>
        <div className="progress-label">Інвестиція в бізнес (вкласти 100 🪙)</div>
        <div className="progress-bg">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="progress-status">{investment} / {target}</div>
      </div>
    </div>
  );
};

export default InvestmentBar;