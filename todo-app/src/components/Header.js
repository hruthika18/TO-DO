import React, { useEffect, useState } from 'react';
import './Header.css';

function Header() {
  const [time, setTime] = useState(new Date());
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');

    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const dateStr = time.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  const timeStr = time.toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  });

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-badge">
          <span className="badge-dot"></span>
          <span>TASK MANAGER</span>
        </div>
        <div className="header-clock">
          <span className="clock-time">{timeStr}</span>
        </div>
      </div>
      <div className="header-main">
        <h1 className="header-title">
          <span className="title-greeting">{greeting} —</span>
          <span className="title-main">Your Tasks</span>
          <span className="title-accent">Await.</span>
        </h1>
        <p className="header-date">{dateStr}</p>
      </div>
      <div className="header-line">
        <div className="line-fill"></div>
      </div>
    </header>
  );
}

export default Header;
