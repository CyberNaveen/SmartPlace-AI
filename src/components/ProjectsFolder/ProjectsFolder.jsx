import React, { useState } from 'react';
import styles from './ProjectsFolder.module.css';

const ProjectsFolder = () => {
  const [projects] = useState([]); // Empty array for now

  if (projects.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <i className="fas fa-folder-open"></i>
        </div>
        <h2>Projects Folder</h2>
        <p>No projects yet. Start working on assignments to create your first project!</p>
        <button className={styles.createButton}>
          <i className="fas fa-plus"></i>
          Create New Project
        </button>
      </div>
    );
  }

  return (
    <div className={styles.projectsFolder}>
      <h1 className={styles.title}>Projects Folder</h1>
      <div className={styles.projectsGrid}>
        {/* Projects will be mapped here when available */}
      </div>
    </div>
  );
};

export default ProjectsFolder;