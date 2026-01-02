import React from 'react';
import { FaTh, FaList } from 'react-icons/fa';

function ViewToggle({ view, onViewChange }) {
  return (
    <div className="view-toggle">
      <button
        className={view === 'grid' ? 'active' : ''}
        onClick={() => onViewChange('grid')}
        aria-label="Switch to grid view"
        aria-pressed={view === 'grid'}
      >
        <FaList /> Grid View
      </button>
      <button
        className={view === 'list' ? 'active' : ''}
        onClick={() => onViewChange('list')}
        aria-label="Switch to list view"
        aria-pressed={view === 'list'}
      >
        <FaTh /> List View
      </button>
    </div>
  );
}

export default ViewToggle;