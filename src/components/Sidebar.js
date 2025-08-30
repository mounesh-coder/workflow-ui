import React from 'react';
import BlockLibrary from './BlockLibrary';
import '../styles/Sidebar.css';

const Sidebar = () => {
  const handleDragStart = (e, blockType) => {
    e.dataTransfer.setData('blockType', blockType);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const renderBlockItem = (blockKey, blockData) => (
    <div
      key={blockKey}
      className="sidebar-block-item"
      draggable
      onDragStart={(e) => handleDragStart(e, blockKey)}
    >
      <div 
        className="block-preview"
        style={{ 
          backgroundColor: blockData.color,
          width: blockData.width,
          height: blockData.height
        }}
      >
        <div className="block-icon">{blockData.icon}</div>
        <div className="block-title">{blockData.title}</div>
      </div>
      <div className="block-info">
        <h4>{blockData.title}</h4>
        <p>{blockData.description}</p>
      </div>
    </div>
  );

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Workflow Blocks</h2>
        <p>Drag blocks to the canvas</p>
      </div>
      
      <div className="sidebar-content">
        <div className="block-category">
          <h3>Basic Blocks</h3>
          <div className="block-grid">
            {renderBlockItem('start', BlockLibrary.start)}
            {renderBlockItem('process', BlockLibrary.process)}
            {renderBlockItem('decision', BlockLibrary.decision)}
            {renderBlockItem('end', BlockLibrary.end)}
          </div>
        </div>

        <div className="block-category">
          <h3>Action Blocks</h3>
          <div className="block-grid">
            {renderBlockItem('action', BlockLibrary.action)}
            {renderBlockItem('api', BlockLibrary.api)}
            {renderBlockItem('email', BlockLibrary.email)}
            {renderBlockItem('delay', BlockLibrary.delay)}
          </div>
        </div>

        <div className="block-category">
          <h3>Data Blocks</h3>
          <div className="block-grid">
            {renderBlockItem('data', BlockLibrary.data)}
          </div>
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="usage-tips">
          <h4>💡 Tips</h4>
          <ul>
            <li>Drag blocks from here to the canvas</li>
            <li>Click and drag blocks to reposition</li>
            <li>Connect blocks by clicking connection points</li>
            <li>Right-click blocks to delete</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
