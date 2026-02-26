import React from 'react';
import styles from './AlumniPortfolio.module.css';

const AlumniPortfolio = ({ alumni, onBack }) => {
  if (!alumni) return null;

  return (
    <div className={styles.portfolio}>
      <button className={styles.backButton} onClick={onBack}>
        <i className="fas fa-arrow-left"></i>
        Back to Alumni Network
      </button>

      <div className={styles.portfolioHeader}>
        <div className={styles.avatar}>
          {alumni.avatar}
        </div>
        <div className={styles.headerInfo}>
          <h1>{alumni.name}</h1>
          <p className={styles.company}>
            <i className="fas fa-building"></i>
            {alumni.company === 'Currently Training' ? 'Currently Training' : `Placed at ${alumni.company}`}
          </p>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Total Points</span>
              <span className={styles.statValue}>{alumni.points}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Problems Solved</span>
              <span className={styles.statValue}>{alumni.solved}</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statLabel}>Batch</span>
              <span className={styles.statValue}>{alumni.year}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.portfolioContent}>
        <div className={styles.section}>
          <h2>Recent Commits</h2>
          <div className={styles.commitList}>
            {alumni.recentCommits?.map((commit, index) => (
              <div key={index} className={styles.commitItem}>
                <span className={styles.commitTask}>{commit.task}</span>
                <span className={styles.commitTime}>{commit.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2>Skill Badges</h2>
          <div className={styles.badgeList}>
            <span className={styles.badge}>Algorithms</span>
            <span className={styles.badge}>System Design</span>
            <span className={styles.badge}>Data Structures</span>
            <span className={styles.badge}>Problem Solving</span>
          </div>
        </div>

        <div className={styles.section}>
          <h2>Achievements</h2>
          <div className={styles.achievements}>
            <div className={styles.achievement}>
              <i className="fas fa-trophy"></i>
              <div>
                <h4>Top Performer</h4>
                <p>Ranked in top 10% of all students</p>
              </div>
            </div>
            <div className={styles.achievement}>
              <i className="fas fa-code"></i>
              <div>
                <h4>Problem Solving</h4>
                <p>Solved {alumni.solved}+ coding problems</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlumniPortfolio;