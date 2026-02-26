import React from 'react';
import styles from './PassedStudentData.module.css';

const PassedStudentData = ({ onViewPortfolio }) => {
  const placedStudents = [
    {
      id: 1,
      name: 'Sarah Williams',
      company: 'Google',
      points: 3400,
      solved: 120,
      year: '2024',
      avatar: 'SW',
      recentCommits: [
        { task: 'Solved System Design Interview', time: '1 day ago' },
        { task: 'Implemented Distributed Cache', time: '3 days ago' },
        { task: 'Added Load Balancer Design', time: '5 days ago' },
      ]
    },
    {
      id: 2,
      name: 'Michael Chen',
      company: 'Microsoft',
      points: 2800,
      solved: 95,
      year: '2024',
      avatar: 'MC',
      recentCommits: [
        { task: 'Solved Azure Architecture Problem', time: '2 days ago' },
        { task: 'Added Microservices Pattern', time: '4 days ago' },
        { task: 'Implemented Circuit Breaker', time: '6 days ago' },
      ]
    },
    {
      id: 3,
      name: 'Emily Davis',
      company: 'Currently Training',
      points: 850,
      solved: 30,
      year: '2024',
      avatar: 'ED',
      recentCommits: [
        { task: 'Solved Binary Tree Problem', time: '1 day ago' },
        { task: 'Added Dynamic Programming Solution', time: '3 days ago' },
        { task: 'Implemented Sorting Algorithm', time: '5 days ago' },
      ]
    },
    {
      id: 4,
      name: 'Rahul Sharma',
      company: 'Amazon',
      points: 3100,
      solved: 110,
      year: '2024',
      avatar: 'RS',
      recentCommits: [
        { task: 'Designed Rate Limiter', time: '2 days ago' },
        { task: 'Implemented Consistent Hashing', time: '4 days ago' },
        { task: 'Added Load Testing Scripts', time: '6 days ago' },
      ]
    },
  ];

  return (
    <div className={styles.passedStudentData}>
      <h1 className={styles.title}>Alumni & Peer Network</h1>
      <p className={styles.subtitle}>Learn from the journeys of successful candidates and view their portfolios.</p>

      <div className={styles.studentsGrid}>
        {placedStudents.map((student) => (
          <div key={student.id} className={styles.studentCard}>
            <div className={styles.cardHeader}>
              <div className={styles.avatar}>
                {student.avatar}
              </div>
              <div className={styles.headerInfo}>
                <h3>{student.name}</h3>
                <p className={styles.company}>
                  <i className="fas fa-building"></i>
                  Placed at {student.company}
                </p>
              </div>
            </div>

            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Points</span>
                <span className={styles.statValue}>{student.points}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statLabel}>Solved</span>
                <span className={styles.statValue}>✓{student.solved}</span>
              </div>
            </div>

            <button 
              className={styles.viewButton}
              onClick={() => onViewPortfolio(student)}
            >
              View Portfolio Data
              <i className="fas fa-arrow-right"></i>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PassedStudentData;