import React from 'react';
import '../styles/Connection.css';

const Connection = ({ 
  connection, 
  sourceBlock, 
  targetBlock, 
  blockLibrary,
  isSelected,
  onSelect,
  onDelete 
}) => {
  const sourceData = blockLibrary[sourceBlock?.type];
  const targetData = blockLibrary[targetBlock?.type];

  if (!sourceBlock || !targetBlock || !sourceData || !targetData) {
    return null;
  }

  // Calculate connection points
  const sourcePoint = sourceData.connectionPoints?.output || { x: 80, y: 80 };
  const targetPoint = targetData.connectionPoints?.input || { x: 80, y: 0 };

  const startX = sourceBlock.position.x + sourcePoint.x;
  const startY = sourceBlock.position.y + sourcePoint.y;
  const endX = targetBlock.position.x + targetPoint.x;
  const endY = targetBlock.position.y + targetPoint.y;

  // Calculate control points for curved line
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2;
  const offset = Math.abs(endX - startX) * 0.3;

  const controlX1 = startX + offset;
  const controlY1 = startY;
  const controlX2 = endX - offset;
  const controlY2 = endY;

  // Create SVG path for curved line
  const pathData = `M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`;

  const handleClick = (e) => {
    e.stopPropagation();
    onSelect(connection.id);
  };

  const handleContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onDelete(connection.id);
  };

  return (
    <g 
      className={`connection ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
      onContextMenu={handleContextMenu}
    >
      {/* Connection line */}
      <path
        d={pathData}
        stroke={isSelected ? '#FFD700' : '#666'}
        strokeWidth={isSelected ? 3 : 2}
        fill="none"
        className="connection-line"
      />
      
      {/* Arrow head */}
      <defs>
        <marker
          id={`arrowhead-${connection.id}`}
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            fill={isSelected ? '#FFD700' : '#666'}
          />
        </marker>
      </defs>
      
      <path
        d={pathData}
        stroke={isSelected ? '#FFD700' : '#666'}
        strokeWidth={isSelected ? 3 : 2}
        fill="none"
        markerEnd={`url(#arrowhead-${connection.id})`}
        className="connection-arrow"
      />

      {/* Connection label */}
      <text
        x={midX}
        y={midY - 10}
        textAnchor="middle"
        className="connection-label"
        fontSize="12"
        fill={isSelected ? '#FFD700' : '#333'}
      >
        {connection.label || 'Connection'}
      </text>
    </g>
  );
};

export default Connection;
