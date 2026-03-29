import React, { useState, useEffect } from 'react';
import './Panda.css';

const Panda = ({ isDashboard = false, isSleeping = false, isCentered = false }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (isSleeping) return; // Don't track mouse if sleeping
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isSleeping]);

  const eyeStyle = isSleeping ? {} : {
    transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)`
  };

  const headStyle = isSleeping ? {} : {
    transform: `rotate(${mousePos.x * 0.2}deg) translate(${mousePos.x * 0.1}px, ${mousePos.y * 0.1}px)`
  };

  return (
    <div className={`panda-wrapper ${isDashboard ? 'dashboard-panda' : ''} ${isCentered ? 'centered-panda' : ''} ${isSleeping ? 'sleeping' : ''}`}>
      <div className="zzz-container">
        <span>Z</span><span>Z</span><span>z</span>
      </div>
      <div className="panda" style={headStyle}>
        <div className="ear ear-left"></div>
        <div className="ear ear-right"></div>
        <div className="face">
          <div className="eye-patch eye-patch-left">
            <div className={`eye eye-left ${isSleeping ? 'closed' : ''}`}>
              {!isSleeping && <div className="pupil" style={eyeStyle}></div>}
            </div>
          </div>
          <div className="eye-patch eye-patch-right">
            <div className={`eye eye-right ${isSleeping ? 'closed' : ''}`}>
              {!isSleeping && <div className="pupil" style={eyeStyle}></div>}
            </div>
          </div>
          <div className="nose"></div>
          <div className="mouth">
            <div className="tongue"></div>
          </div>
        </div>
        <div className="body"></div>
        <div className="paw paw-left"></div>
        <div className="paw paw-right"></div>
      </div>
    </div>
  );
};

export default Panda;
