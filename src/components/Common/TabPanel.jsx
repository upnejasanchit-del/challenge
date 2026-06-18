import React from 'react';

/**
 * Reusable accessible tab panel wrapper component.
 * Implements WAI-ARIA tabpanel pattern for keyboard navigation and screen reader support.
 *
 * @param {object} props
 * @param {string} props.id - Unique panel identifier (e.g., 'dashboard').
 * @param {string} props.activeTab - Currently active tab identifier.
 * @param {React.ReactNode} props.children - Panel content to render when active.
 * @returns {React.ReactElement} Accessible tabpanel element.
 */
export function TabPanel({ id, activeTab, children }) {
  return (
    <div
      id={`panel-${id}`}
      role="tabpanel"
      aria-labelledby={`tab-${id}`}
      hidden={activeTab !== id}
    >
      {activeTab === id && children}
    </div>
  );
}
export default TabPanel;
