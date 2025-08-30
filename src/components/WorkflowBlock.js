import React, { useRef, useEffect } from 'react';
import Draggable from 'react-draggable';
import BlockLibrary from './BlockLibrary';
import '../styles/WorkflowBlock.css';

const WorkflowBlock = ({ 
  block, 
  isSelected, 
  onSelect, 
  onMove, 
  onDelete, 
  onConnectionStart,
  onConnectionEnd,
  isConnecting = false
}) => {
  const blockRef = useRef(null);
  const blockData = BlockLibrary[block.type];

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(block.id);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(block.id);
  };

  const handleDragStop = (e, data) => {
    onMove(block.id, { x: data.x, y: data.y });
  };

  const handleConnectionPointClick = (e, pointKey, pointData) => {
    e.stopPropagation();
    
    if (pointKey.startsWith('output')) {
      // Starting a connection from output point
      onConnectionStart(block.id, pointKey, { x: pointData.x, y: pointData.y });
    } else if (pointKey.startsWith('input')) {
      // Ending a connection at input point
      onConnectionEnd(block.id, pointKey, { x: pointData.x, y: pointData.y });
    }
  };

  const renderConnectionPoints = () => {
    if (!blockData.connectionPoints) return null;

    return Object.entries(blockData.connectionPoints).map(([pointKey, pointData]) => {
      const isInput = pointKey.startsWith('input');
      
      return (
        <div
          key={pointKey}
          className={`connection-point ${pointKey} ${isInput ? 'input' : 'output'}`}
          style={{
            left: pointData.x - 8,
            top: pointData.y - 8,
            position: 'absolute'
          }}
          onClick={(e) => handleConnectionPointClick(e, pointKey, pointData)}
          title={`${pointKey} connection point - ${isInput ? 'Click to end connection' : 'Click to start connection'}`}
        />
      );
    });
  };

  return (
    <Draggable
      position={{ x: block.position.x, y: block.position.y }}
      onStop={handleDragStop}
      bounds="parent"
    >
      <div
        ref={blockRef}
        className={`workflow-block ${isSelected ? 'selected' : ''} ${isConnecting ? 'connecting' : ''}`}
        style={{
          backgroundColor: blockData.color,
          width: blockData.width,
          height: blockData.height,
          border: isSelected ? '3px solid #FFD700' : '2px solid #333'
        }}
        onClick={handleClick}
        onContextMenu={handleContextMenu}
      >
        <div className="block-header">
          <div className="block-icon">{blockData.icon}</div>
          <div className="block-title">{blockData.title}</div>
        </div>
        
        <div className="block-content">
          <div className="block-description">{blockData.description}</div>
        </div>

        {renderConnectionPoints()}

        {isSelected && (
          <div className="block-controls">
            <button 
              className="block-delete-btn"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(block.id);
              }}
              title="Delete block"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </Draggable>
  );
};

export default WorkflowBlock;
