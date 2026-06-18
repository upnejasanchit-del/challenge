import React, { useEffect } from 'react';

/**
 * Application header containing the EcoPulse logo and tab navigation bar.
 * Implements WAI-ARIA tablist pattern for accessible keyboard navigation.
 *
 * @param {object} props
 * @param {string[]} props.tabs - Ordered list of tab identifiers.
 * @param {string} props.activeTab - Currently selected tab identifier.
 * @param {function} props.onTabClick - Callback invoked when a tab is clicked.
 * @param {function} props.onKeyDown - Keyboard event handler for arrow-key navigation.
 * @returns {React.ReactElement} Header element with logo and navigation.
 * @carbon-relevance Main navigation header for the application, ensuring accessibility to all carbon tracking metrics sections.
 */
export function AppHeader({ tabs, activeTab, onTabClick, onKeyDown }) {
  
  // Accessibility Focus Alignment for keyboard tab navigation (WAI-ARIA)
  useEffect(() => {
    const activeTabElement = document.getElementById(`tab-${activeTab}`);
    if (
      activeTabElement && 
      document.activeElement && 
      document.activeElement.getAttribute('role') === 'tab'
    ) {
      activeTabElement.focus();
    }
  }, [activeTab]);

  return (
    <header className="app-header">
      <div className="app-logo">
        <svg width="24" height="24" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" />
          <path d="M30,50 Q45,20 70,50 Q45,80 30,50" fill="none" stroke="#FFFFFF" strokeWidth="8" />
        </svg>
        <h1>EcoPulse</h1>
      </div>

      <nav
        role="tablist"
        aria-label="Application sections"
        className="app-navigation"
        onKeyDown={onKeyDown}
      >
        {tabs.map((tab) => (
          <button
            key={tab}
            id={`tab-${tab}`}
            role="tab"
            aria-selected={activeTab === tab}
            aria-controls={`panel-${tab}`}
            tabIndex={activeTab === tab ? 0 : -1}
            className={`nav-button ${activeTab === tab ? 'active' : ''}`}
            onClick={() => onTabClick(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default AppHeader;
