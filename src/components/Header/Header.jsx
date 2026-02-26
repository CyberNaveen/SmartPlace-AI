import React, { useState, useEffect } from 'react';
import styles from './Header.module.css';
import { menuIcons, cancelIcons, getResponsiveIcon } from '../../utils/icons';
import chatIcon from '../../assets/icons/chat/chat.png';

const Header = ({ userName, onCopilotOpen, onMenuToggle, isMobileMenuOpen, userPoints }) => {
  const [menuIcon, setMenuIcon] = useState(menuIcons[38]);
  const [cancelIcon, setCancelIcon] = useState(cancelIcons[38]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const updateIcons = () => {
      setMenuIcon(getResponsiveIcon(menuIcons, 38));
      setCancelIcon(getResponsiveIcon(cancelIcons, 38));
      setIsMobile(window.innerWidth <= 768);
    };

    updateIcons();
    window.addEventListener('resize', updateIcons);
    return () => window.removeEventListener('resize', updateIcons);
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.headerLeft}>
        <button 
          className={`${styles.menuToggle} ${isMobileMenuOpen ? styles.active : ''}`} 
          onClick={onMenuToggle}
        >
          <img 
            src={isMobileMenuOpen ? cancelIcon : menuIcon} 
            alt={isMobileMenuOpen ? "Close menu" : "Open menu"}
            className={styles.menuIcon}
          />
        </button>
        <h1>Dashboard</h1>
      </div>

      <div className={styles.headerRight}>
        <button className={styles.copilotButton} onClick={onCopilotOpen}>
          {isMobile ? (
            <img src={chatIcon} alt="Chat" className={styles.chatIcon} />
          ) : (
            <>
              <i className="fas fa-robot"></i>
              <span>AI Copilot</span>
            </>
          )}
        </button>
        
        <div className={styles.userBadge}>
          <span className={styles.badgeName}>{userName}</span>
          <span className={styles.badgePoints}>{userPoints} pts</span>
          <span className={styles.badgeTier}>Gold</span>
        </div>
      </div>
    </header>
  );
};

export default Header;