import React, { useState, useRef, useEffect } from 'react';
import WorkflowBlock from './WorkflowBlock';
import Connection from './Connection';
import BlockLibrary from './BlockLibrary';
import '../styles/Canvas.css';

const Canvas = ({
  blocks,
  connections,
  onDrop,
  onDragOver,
  onBlockMove,
  onBlockDelete,
  onBlockSelect,
  onConnectionAdd,
  onConnectionDelete,
  selectedBlock,
  draggingConnection,
  setDraggingConnection
}) => {
  const canvasRef = useRef(null);
  const [selectedConnection, setSelectedConnection] = useState(null);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  // Update canvas size on mount and resize
  useEffect(() => {
    const updateCanvasSize = () => {
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        setCanvasSize({ width: rect.width, height: rect.height });
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  // Handle canvas click to deselect
  const handleCanvasClick = (e) => {
    if (e.target === canvasRef.current) {
      onBlockSelect(null);
      setSelectedConnection(null);
      // Cancel any ongoing connection
      if (draggingConnection) {
        setDraggingConnection(null);
        console.log('Connection cancelled');
      }
    }
  };

  // Handle connection creation
  const handleConnectionStart = (blockId, pointKey, pointData) => {
    console.log('Starting connection from:', blockId, pointKey);
    setDraggingConnection({
      sourceBlockId: blockId,
      sourcePoint: pointKey,
      startPosition: pointData
    });
  };

  const handleConnectionEnd = (blockId, pointKey, pointData) => {
    console.log('Ending connection at:', blockId, pointKey);
    if (draggingConnection && draggingConnection.sourceBlockId !== blockId) {
      console.log('Creating connection from', draggingConnection.sourceBlockId, 'to', blockId);
      onConnectionAdd(draggingConnection.sourceBlockId, blockId);
    } else {
      console.log('Invalid connection: same block or no source');
    }
    setDraggingConnection(null);
  };

  // Handle mouse move for dragging connections
  const handleMouseMove = (e) => {
    if (draggingConnection && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      
      // Update dragging connection preview
      setDraggingConnection(prev => ({
        ...prev,
        currentPosition: { x: mouseX, y: mouseY }
      }));
    }
  };

  // Render dragging connection preview
  const renderDraggingConnection = () => {
    if (!draggingConnection || !draggingConnection.currentPosition) return null;

    const sourceBlock = blocks.find(b => b.id === draggingConnection.sourceBlockId);
    if (!sourceBlock) return null;

    const sourceData = BlockLibrary[sourceBlock.type];
    const sourcePoint = sourceData.connectionPoints?.output || { x: 80, y: 80 };
    
    const startX = sourceBlock.position.x + sourcePoint.x;
    const startY = sourceBlock.position.y + sourcePoint.y;
    const endX = draggingConnection.currentPosition.x;
    const endY = draggingConnection.currentPosition.y;

    // Calculate control points for curved line
    const offset = Math.abs(endX - startX) * 0.3;
    const controlX1 = startX + offset;
    const controlY1 = startY;
    const controlX2 = endX - offset;
    const controlY2 = endY;

    const pathData = `M ${startX} ${startY} C ${controlX1} ${controlY1}, ${controlX2} ${controlY2}, ${endX} ${endY}`;

    return (
      <g className="dragging-connection">
        <path
          d={pathData}
          stroke="#FFD700"
          strokeWidth="3"
          strokeDasharray="5,5"
          fill="none"
          opacity="0.8"
        />
        {/* End point indicator */}
        <circle
          cx={endX}
          cy={endY}
          r="6"
          fill="#FFD700"
          stroke="#333"
          strokeWidth="2"
        />
      </g>
    );
  };

  return (
    <div 
      ref={canvasRef}
      className={`canvas ${draggingConnection ? 'connecting' : ''}`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onClick={handleCanvasClick}
      onMouseMove={handleMouseMove}
    >
      <svg 
        className="canvas-svg"
        width={canvasSize.width}
        height={canvasSize.height}
        style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
      >
        {/* Render connections */}
        {connections.map(connection => {
          const sourceBlock = blocks.find(b => b.id === connection.source);
          const targetBlock = blocks.find(b => b.id === connection.target);
          
          return (
            <Connection
              key={connection.id}
              connection={connection}
              sourceBlock={sourceBlock}
              targetBlock={targetBlock}
              blockLibrary={BlockLibrary}
              isSelected={selectedConnection === connection.id}
              onSelect={setSelectedConnection}
              onDelete={onConnectionDelete}
            />
          );
        })}
        
        {/* Render dragging connection preview */}
        {renderDraggingConnection()}
      </svg>

      {/* Render blocks */}
      {blocks.map(block => (
        <WorkflowBlock
          key={block.id}
          block={block}
          isSelected={selectedBlock === block.id}
          onSelect={onBlockSelect}
          onMove={onBlockMove}
          onDelete={onBlockDelete}
          onConnectionStart={handleConnectionStart}
          onConnectionEnd={handleConnectionEnd}
          isConnecting={!!draggingConnection}
        />
      ))}

      {/* Canvas grid background */}
      <div className="canvas-grid" />
      
      {/* Canvas info */}
      <div className="canvas-info">
        <div className="canvas-stats">
          <span>Blocks: {blocks.length}</span>
          <span>Connections: {connections.length}</span>
          {draggingConnection && (
            <span style={{ color: '#FFD700', fontWeight: 'bold' }}>
              Connecting...
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default Canvas;
