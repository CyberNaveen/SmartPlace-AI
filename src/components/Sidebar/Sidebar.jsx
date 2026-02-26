import React from 'react';
import styles from './Sidebar.module.css';

const Sidebar = ({ activeTab, setActiveTab, onLogout, isMobileOpen, onMobileClose, userName, userPoints }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'profile', label: 'My Profile', icon: 'fa-user' },
    { id: 'assignments', label: 'Daily Assignment', icon: 'fa-tasks' },
    { id: 'passed', label: 'Passed Student Data', icon: 'fa-graduation-cap' },
    { id: 'projects', label: 'Projects Folder', icon: 'fa-folder' },
    { id: 'syllabus', label: 'Syllabus Learning', icon: 'fa-book' },
    { id: 'study', label: 'Study Plan', icon: 'fa-calendar-alt' },
  ];

  const handleItemClick = (id) => {
    setActiveTab(id);
    onMobileClose();
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div className={styles.overlay} onClick={onMobileClose}></div>
      )}
      
      <div className={`${styles.sidebar} ${isMobileOpen ? styles.open : ''}`}>
        <div className={styles.logo}>
          <h2>Placement AI</h2>
        </div>

        <div className={styles.userInfo}>
          <div className={styles.userAvatar}>
            <i className="fas fa-user-circle"></i>
          </div>
          <div className={styles.userDetails}>
            <p className={styles.userName}>{userName}</p>
            <p className={styles.userPoints}>{userPoints} pts • Gold</p>
          </div>
        </div>

        <nav className={styles.nav}>
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`${styles.navItem} ${activeTab === item.id ? styles.active : ''}`}
              onClick={() => handleItemClick(item.id)}
            >
              <i className={`fas ${item.icon}`}></i>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button className={styles.logoutButton} onClick={onLogout}>
          <i className="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </div>
    </>
  );
};

export default Sidebar;