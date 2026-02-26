import React, { useState, useEffect } from 'react';
import styles from './Copilot.module.css';
import { cancelIcons, getResponsiveIcon } from '../../utils/icons';
import chatIcon from '../../assets/icons/chat/chat.png';

const Copilot = ({ isOpen, onClose }) => {
  const [message, setMessage] = useState('');
  const [cancelIcon, setCancelIcon] = useState(cancelIcons[38]);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: 'Hello! I am your AI Placement Copilot. Need help with an algorithm or interview prep?'
    }
  ]);

  useEffect(() => {
    const updateIcon = () => {
      setCancelIcon(getResponsiveIcon(cancelIcons, 38));
    };

    if (isOpen) {
      updateIcon();
      window.addEventListener('resize', updateIcon);
    }
    
    return () => window.removeEventListener('resize', updateIcon);
  }, [isOpen]);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { type: 'user', content: message }]);
      
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          type: 'bot', 
          content: 'I understand your query. Let me help you with that.' 
        }]);
      }, 1000);
      
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div className={styles.copilotOverlay} onClick={onClose}>
      <div className={styles.copilotSidebar} onClick={(e) => e.stopPropagation()}>
        <div className={styles.copilotHeader}>
          <div className={styles.headerLeft}>
            <img src={chatIcon} alt="Copilot" className={styles.headerChatIcon} />
            <h3>AI Copilot</h3>
          </div>
          <button className={styles.closeButton} onClick={onClose}>
            <img 
              src={cancelIcon} 
              alt="Close" 
              className={styles.closeIcon}
            />
          </button>
        </div>

        <div className={styles.copilotMessages}>
          {messages.map((msg, index) => (
            <div key={index} className={`${styles.message} ${styles[msg.type]}`}>
              {msg.type === 'bot' && (
                <div className={styles.messageAvatar}>
                  <img src={chatIcon} alt="Bot" className={styles.botIcon} />
                </div>
              )}
              <div className={styles.messageContent}>
                <p>{msg.content}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.copilotInput}>
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask copilot..."
          />
          <button onClick={handleSend} disabled={!message.trim()}>
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Copilot;