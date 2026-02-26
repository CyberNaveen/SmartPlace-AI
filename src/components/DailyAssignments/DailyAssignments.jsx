import React, { useState } from 'react';
import styles from './DailyAssignments.module.css';

const DailyAssignments = ({ updateUserPoints, userPoints }) => {
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [code, setCode] = useState('// Write your solution here...\n\nfunction solve(input) {\n  \n}');
  const [commitMessage, setCommitMessage] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [pointsAdded, setPointsAdded] = useState(0);

  const assignments = [
    {
      id: 1,
      title: 'Implement Binary Search Tree',
      description: 'Write a complete BST implementation in your preferred language including insert, delete, and search operations.',
      difficulty: 'Medium',
      points: 50,
      language: 'JavaScript'
    },
    {
      id: 2,
      title: 'Two Sum Problem',
      description: 'Find two numbers in an array that add up to a target sum.',
      difficulty: 'Easy',
      points: 20,
      language: 'JavaScript'
    },
    {
      id: 3,
      title: 'Design a Rate Limiter',
      description: 'Design a distributed rate limiter for a REST API using sliding window log.',
      difficulty: 'Hard',
      points: 100,
      language: 'System Design'
    },
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'Hard': return '#ef4444';
      default: return '#64748b';
    }
  };

  const handleAssignmentClick = (assignment) => {
    setSelectedAssignment(assignment);
    setCode(`// ${assignment.title}\n// Write your solution here...\n\nfunction solve(input) {\n  \n}`);
  };

  const handleCommit = () => {
    if (!commitMessage.trim()) {
      alert('Please enter a commit message');
      return;
    }
    
    const points = selectedAssignment.points;
    updateUserPoints(points);
    setPointsAdded(points);
    setShowSuccess(true);
    
    setTimeout(() => setShowSuccess(false), 3000);
    setCommitMessage('');
  };

  return (
    <div className={styles.assignments}>
      <h1 className={styles.title}>Daily Assignments</h1>

      <div className={styles.assignmentsList}>
        {assignments.map((assignment) => (
          <div
            key={assignment.id}
            className={`${styles.assignmentCard} ${selectedAssignment?.id === assignment.id ? styles.selected : ''}`}
            onClick={() => handleAssignmentClick(assignment)}
          >
            <div className={styles.assignmentHeader}>
              <h3>{assignment.title}</h3>
              <span 
                className={styles.difficultyBadge}
                style={{ backgroundColor: getDifficultyColor(assignment.difficulty) }}
              >
                {assignment.difficulty}
              </span>
            </div>
            <p className={styles.assignmentDescription}>{assignment.description}</p>
            <div className={styles.assignmentPoints}>
              <i className="fas fa-star"></i>
              <span>{assignment.points} pts</span>
            </div>
          </div>
        ))}
      </div>

      {selectedAssignment && (
        <div className={styles.workspace}>
          <h2>Workspace: {selectedAssignment.title}</h2>
          <p className={styles.workspaceHint}>
            Write your complete code below. Once verified, commit and push your changes to your portfolio.
          </p>
          
          <div className={styles.codeEditor}>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck="false"
              className={styles.codeTextarea}
            />
          </div>

          <div className={styles.commitSection}>
            <input
              type="text"
              className={styles.commitInput}
              placeholder="Commit message (e.g. Added insert method to BST)"
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
            />
            <button className={styles.commitButton} onClick={handleCommit}>
              <i className="fas fa-code-branch"></i>
              Commit & Push
            </button>
          </div>

          {showSuccess && (
            <div className={styles.successMessage}>
              <i className="fas fa-check-circle"></i>
              Solution pushed successfully! +{pointsAdded} points added. Total points: {userPoints}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DailyAssignments;