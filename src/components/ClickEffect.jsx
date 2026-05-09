import React from 'react';

const ClickEffect = ({ clicks }) => {
  return (
    <>
      {clicks.map((click) => (
        <div
          key={click.id}
          className="click-animation"
          style={{ left: click.x, top: click.y }}
        >
          +{click.value}
        </div>
      ))}
    </>
  );
};

export default ClickEffect;