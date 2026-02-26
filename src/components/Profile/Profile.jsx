import React from 'react';
import styles from './Profile.module.css';

const Profile = ({ userName, userPoints, problemsSolved }) => {
  const recentCommits = [
    { task: 'Solved Design Rate Limiter', time: '2 days ago' },
    { task: 'Added DP solution for Knapsack', time: '5 days ago' },
    { task: 'Implemented Binary Search Tree', time: '1 week ago' },
  ];

  const skillBadges = ['Algorithms', 'System Design', 'React', 'Data Structures', 'Python'];

  return (
    <div className={styles.profile}>
      <div className={styles.profileHeader}>
        <div className={styles.profileAvatar}>
          <i className="fas fa-user-circle"></i>
        </div>
        <div className={styles.profileInfo}>
          <h1>{userName}</h1>
          <p className={styles.profileRole}>Student</p>
          <div className={styles.profilePoints}>
            <span className={styles.points}>{userPoints} pts</span>
            <span className={styles.tier}>Gold</span>
          </div>
        </div>
      </div>

      <div className={styles.profileContent}>
        <div className={styles.leftColumn}>
          <div className={styles.section}>
            <h2>Recent Commits</h2>
            <div className={styles.commitList}>
              {recentCommits.map((commit, index) => (
                <div key={index} className={styles.commitItem}>
                  <span className={styles.commitTask}>{commit.task}</span>
                  <span className={styles.commitTime}>{commit.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.rightColumn}>
          <div className={styles.section}>
            <h2>Skill Badges</h2>
            <div className={styles.badgeList}>
              {skillBadges.map((badge, index) => (
                <span key={index} className={styles.badge}>
                  {badge}
                </span>
              ))}
            </div>
          </div>
          
          <div className={styles.section}>
            <h2>Statistics</h2>
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Problems Solved</span>
                <span className={styles.statValue}>{problemsSolved}</span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statLabel}>Total Points</span>
                <span className={styles.statValue}>{userPoints}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;