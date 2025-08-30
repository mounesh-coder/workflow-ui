import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import './styles/App.css';

function App() {
  const [blocks, setBlocks] = useState([]);
  const [connections, setConnections] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [draggingConnection, setDraggingConnection] = useState(null);

  // Add a new block to the canvas
  const addBlock = useCallback((blockType, position) => {
    const newBlock = {
      id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type: blockType,
      position: position,
      title: blockType,
      data: {}
    };
    setBlocks(prev => [...prev, newBlock]);
  }, []);

  // Update block position
  const updateBlockPosition = useCallback((blockId, newPosition) => {
    setBlocks(prev => 
      prev.map(block => 
        block.id === blockId 
          ? { ...block, position: newPosition }
          : block
      )
    );
  }, []);

  // Delete a block
  const deleteBlock = useCallback((blockId) => {
    setBlocks(prev => prev.filter(block => block.id !== blockId));
    setConnections(prev => prev.filter(conn => 
      conn.source !== blockId && conn.target !== blockId
    ));
  }, []);

  // Add a connection between blocks
  const addConnection = useCallback((sourceId, targetId) => {
    const newConnection = {
      id: `conn-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      source: sourceId,
      target: targetId
    };
    setConnections(prev => [...prev, newConnection]);
    console.log('Connection created:', newConnection);
  }, []);

  // Delete a connection
  const deleteConnection = useCallback((connectionId) => {
    setConnections(prev => prev.filter(conn => conn.id !== connectionId));
  }, []);

  // Handle canvas drop
  const handleCanvasDrop = useCallback((e) => {
    e.preventDefault();
    const blockType = e.dataTransfer.getData('blockType');
    if (blockType) {
      const rect = e.currentTarget.getBoundingClientRect();
      const position = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
      addBlock(blockType, position);
    }
  }, [addBlock]);

  // Handle canvas drag over
  const handleCanvasDragOver = useCallback((e) => {
    e.preventDefault();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Dynamic Workflow UI</h1>
        <div className="app-controls">
          <button 
            className="btn btn-primary"
            onClick={() => {
              console.log('Current workflow:', { blocks, connections });
            }}
          >
            Export Workflow
          </button>
          <button 
            className="btn btn-secondary"
            onClick={() => {
              setBlocks([]);
              setConnections([]);
            }}
          >
            Clear All
          </button>
        </div>
      </header>
      
      <main className="app-main">
        <Sidebar />
        <Canvas
          blocks={blocks}
          connections={connections}
          onDrop={handleCanvasDrop}
          onDragOver={handleCanvasDragOver}
          onBlockMove={updateBlockPosition}
          onBlockDelete={deleteBlock}
          onBlockSelect={setSelectedBlock}
          onConnectionAdd={addConnection}
          onConnectionDelete={deleteConnection}
          selectedBlock={selectedBlock}
          draggingConnection={draggingConnection}
          setDraggingConnection={setDraggingConnection}
        />
      </main>
    </div>
  );
}

export default App;
