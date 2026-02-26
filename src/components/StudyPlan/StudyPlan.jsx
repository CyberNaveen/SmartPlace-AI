import React, { useState } from 'react';
import styles from './StudyPlan.module.css';

const StudyPlan = () => {
  const [plans] = useState([]); // Empty array for now

  if (plans.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <i className="fas fa-calendar-alt"></i>
        </div>
        <h2>Study Plan</h2>
        <p>No study plan created yet. Create a personalized study plan to track your progress!</p>
        <button className={styles.createButton}>
          <i className="fas fa-plus"></i>
          Create Study Plan
        </button>
      </div>
    );
  }

  return (
    <div className={styles.studyPlan}>
      <h1 className={styles.title}>Study Plan</h1>
      <div className={styles.plansGrid}>
        {/* Study plans will be mapped here when available */}
      </div>
    </div>
  );
};

export default StudyPlan;