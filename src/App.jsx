import React, { useState } from 'react';
import Login from './components/Login/Login';
import Dashboard from './components/Dashboard/Dashboard';
import styles from './App.module.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userPoints, setUserPoints] = useState(1250);
  const [problemsSolved, setProblemsSolved] = useState(45);

  const handleLogin = (name) => {
    setUserName(name);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
  };

  const updateUserPoints = (points) => {
    setUserPoints(prev => prev + points);
    setProblemsSolved(prev => prev + 1);
  };

  return (
    <div className={styles.app}>
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : (
        <Dashboard 
          userName={userName} 
          onLogout={handleLogout}
          userPoints={userPoints}
          problemsSolved={problemsSolved}
          updateUserPoints={updateUserPoints}
        />
      )}
    </div>
  );
}

export default App;