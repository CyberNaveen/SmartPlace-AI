import React from 'react';
import styles from './AlumniNetwork.module.css';

const AlumniNetwork = () => {
  const alumni = [
    {
      name: 'Sarah Williams',
      placement: 'Google',
      points: 3400,
      solved: 120,
      avatar: 'SW',
    },
    {
      name: 'Michael Chen',
      placement: 'Microsoft',
      points: 2800,
      solved: 95,
      avatar: 'MC',
    },
    {
      name: 'Emily Davis',
      placement: 'Currently Training',
      points: 850,
      solved: 30,
      avatar: 'ED',
    },
  ];

  return (
    <div className={styles.alumniNetwork}>
      <h1 className={styles.title}>Alumni & Peer Network</h1>
      <p className={styles.subtitle}>Learn from the journeys of successful candidates and view their portfolios.</p>

      <div className={styles.alumniGrid}>
        {alumni.map((person, index) => (
          <div key={index} className={styles.alumniCard}>
            <div className={styles.cardHeader}>
              <div className={styles.avatar}>
                {person.avatar}
              </div>
              <div className={styles.headerInfo}>
                <h3>{person.name}</h3>
                <p className={styles.placement}>Placed at {person.placement}</p>
              </div>
            </div>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Points</span>
                <span className={styles.statValue}>{person.points}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Solved</span>
                <span className={styles.statValue}>✓{person.solved}</span>
              </div>
            </div>

            <button className={styles.viewButton}>
              View Portfolio Data
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlumniNetwork;
