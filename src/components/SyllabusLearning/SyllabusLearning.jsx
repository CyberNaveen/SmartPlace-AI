import React, { useState } from 'react';
import styles from './SyllabusLearning.module.css';

const SyllabusLearning = () => {
  const [courses] = useState([]); // Empty array for now

  if (courses.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <i className="fas fa-book-open"></i>
        </div>
        <h2>Syllabus Learning</h2>
        <p>No courses in progress. Browse our syllabus to start learning!</p>
        <button className={styles.browseButton}>
          <i className="fas fa-search"></i>
          Browse Syllabus
        </button>
      </div>
    );
  }

  return (
    <div className={styles.syllabusLearning}>
      <h1 className={styles.title}>Syllabus Learning</h1>
      <div className={styles.coursesGrid}>
        {/* Courses will be mapped here when available */}
      </div>
    </div>
  );
};

export default SyllabusLearning;