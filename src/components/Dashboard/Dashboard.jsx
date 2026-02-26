import React, { useState, useEffect } from 'react';
import Sidebar from '../Sidebar/Sidebar';
import Header from '../Header/Header';
import Copilot from '../Copilot/Copilot';
import DailyAssignments from '../DailyAssignments/DailyAssignments';
import PassedStudentData from '../PassedStudentData/PassedStudentData';
import ProjectsFolder from '../ProjectsFolder/ProjectsFolder';
import SyllabusLearning from '../SyllabusLearning/SyllabusLearning';
import StudyPlan from '../StudyPlan/StudyPlan';
import Profile from '../Profile/Profile';
import AlumniPortfolio from '../AlumniPortfolio/AlumniPortfolio';
import styles from './Dashboard.module.css';

const Dashboard = ({ userName, onLogout, userPoints, problemsSolved, updateUserPoints }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isCopilotOpen, setIsCopilotOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedAlumni, setSelectedAlumni] = useState(null);

  // Close mobile menu when window resizes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
    if (tab !== 'alumni-portfolio') {
      setSelectedAlumni(null);
    }
  };

  const handleViewAlumniPortfolio = (alumni) => {
    setSelectedAlumni(alumni);
    setActiveTab('alumni-portfolio');
    setIsMobileMenuOpen(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <Profile userName={userName} userPoints={userPoints} problemsSolved={problemsSolved} />;
      case 'assignments':
        return <DailyAssignments updateUserPoints={updateUserPoints} userPoints={userPoints} />;
      case 'passed':
        return <PassedStudentData onViewPortfolio={handleViewAlumniPortfolio} />;
      case 'projects':
        return <ProjectsFolder />;
      case 'syllabus':
        return <SyllabusLearning />;
      case 'study':
        return <StudyPlan />;
      case 'alumni-portfolio':
        return <AlumniPortfolio alumni={selectedAlumni} onBack={() => setActiveTab('passed')} />;
      default:
        return (
          <div className={styles.dashboardContent}>
            {/* Welcome Section */}
            <div className={styles.welcomeSection}>
              <h1 className={styles.welcomeTitle}>Welcome back, {userName}</h1>
              <p className={styles.welcomeSubtitle}>Here is your placement training overview for today.</p>
            </div>

            {/* Stats Cards */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <h3 className={styles.statLabel}>Total Points</h3>
                <p className={styles.statValue}>{userPoints}</p>
                <p className={styles.statChange}>+5 this week</p>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: `${(userPoints/2000)*100}%` }}></div>
                </div>
                <p className={styles.progressText}>{Math.round((userPoints/2000)*100)}% to Next Tier</p>
              </div>

              <div className={styles.statCard}>
                <h3 className={styles.statLabel}>Problems Solved</h3>
                <p className={styles.statValue}>{problemsSolved}</p>
                <p className={styles.statChange}>+5 this week</p>
              </div>

              <div className={styles.statCard}>
                <h3 className={styles.statLabel}>Upcoming Interviews</h3>
                <p className={styles.statValue}>2</p>
                <p className={styles.statChange}>Next in 3 days</p>
              </div>
            </div>

            {/* Activity Graph */}
            <div className={styles.activityGraph}>
              <h3 className={styles.graphTitle}>Activity Graph</h3>
              <div className={styles.graphPlaceholder}>
                <div className={styles.graphBars}>
                  <div className={styles.bar} style={{ height: '40px' }}></div>
                  <div className={styles.bar} style={{ height: '65px' }}></div>
                  <div className={styles.bar} style={{ height: '30px' }}></div>
                  <div className={styles.bar} style={{ height: '80px' }}></div>
                  <div className={styles.bar} style={{ height: '55px' }}></div>
                  <div className={styles.bar} style={{ height: '45px' }}></div>
                  <div className={styles.bar} style={{ height: '70px' }}></div>
                  <div className={styles.bar} style={{ height: '35px' }}></div>
                  <div className={styles.bar} style={{ height: '60px' }}></div>
                  <div className={styles.bar} style={{ height: '50px' }}></div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={styles.dashboard}>
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        onLogout={onLogout}
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={() => setIsMobileMenuOpen(false)}
        userName={userName}
        userPoints={userPoints}
      />
      
      <div className={styles.mainContent}>
        <Header 
          userName={userName} 
          onCopilotOpen={() => setIsCopilotOpen(true)}
          onMenuToggle={toggleMobileMenu}
          isMobileMenuOpen={isMobileMenuOpen}
          userPoints={userPoints}
        />
        
        <div className={styles.contentArea}>
          {renderContent()}
        </div>
      </div>

      <Copilot 
        isOpen={isCopilotOpen} 
        onClose={() => setIsCopilotOpen(false)} 
      />
    </div>
  );
};

export default Dashboard;