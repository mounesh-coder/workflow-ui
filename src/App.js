import React, { useState, useCallback, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import Canvas from './components/Canvas';
import ProjectCreationForm from './components/ProjectCreationForm';
import './styles/App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard', 'project-form', 'workflow'
  const [project, setProject] = useState(null);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [blocks, setBlocks] = useState([]);
  const [connections, setConnections] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [draggingConnection, setDraggingConnection] = useState(null);
  const fileInputRef = useRef(null);

  // Load project from localStorage on startup
  useEffect(() => {
    const savedProject = localStorage.getItem('currentProject');
    const savedBlocks = localStorage.getItem('currentBlocks');
    const savedConnections = localStorage.getItem('currentConnections');
    
    if (savedProject && savedBlocks && savedConnections) {
      setProject(JSON.parse(savedProject));
      setBlocks(JSON.parse(savedBlocks));
      setConnections(JSON.parse(savedConnections));
      setCurrentView('workflow');
    }
  }, []);

  // Save project data to localStorage whenever it changes
  useEffect(() => {
    if (project) {
      localStorage.setItem('currentProject', JSON.stringify(project));
    }
  }, [project]);

  useEffect(() => {
    if (blocks.length > 0 || connections.length > 0) {
      localStorage.setItem('currentBlocks', JSON.stringify(blocks));
      localStorage.setItem('currentConnections', JSON.stringify(connections));
    }
  }, [blocks, connections]);

  // Save project to recent projects
  const saveToRecentProjects = useCallback((projectData, blockCount = 0, connectionCount = 0) => {
    const recentProjects = JSON.parse(localStorage.getItem('recentProjects') || '[]');
    const projectWithStats = {
      ...projectData,
      blockCount,
      connectionCount,
      hasWorkflow: blockCount > 0 || connectionCount > 0
    };
    
    // Remove existing project with same ID
    const filteredProjects = recentProjects.filter(p => p.id !== projectData.id);
    
    // Add to beginning
    const updatedProjects = [projectWithStats, ...filteredProjects].slice(0, 20); // Keep last 20
    
    localStorage.setItem('recentProjects', JSON.stringify(updatedProjects));
  }, []);

  // Show project creation form
  const handleShowCreateProject = useCallback(() => {
    setCurrentView('project-form');
    setShowProjectForm(true);
  }, []);

  // Create a new project
  const handleCreateProject = useCallback((projectData) => {
    const newProject = {
      id: uuidv4(),
      ...projectData,
      version: '1.0.0'
    };
    setProject(newProject);
    setShowProjectForm(false);
    setCurrentView('workflow');
    
    // Clear any existing workflow
    setBlocks([]);
    setConnections([]);
    setSelectedBlock(null);
    setDraggingConnection(null);
    
    // Save to recent projects
    saveToRecentProjects(newProject, 0, 0);
    
    console.log('Project created:', newProject);
  }, [saveToRecentProjects]);

  // Open existing project
  const handleOpenProject = useCallback((projectData) => {
    setProject(projectData);
    setCurrentView('workflow');
    
    // Try to load saved workflow data for this project
    const savedBlocks = localStorage.getItem(`project_${projectData.id}_blocks`);
    const savedConnections = localStorage.getItem(`project_${projectData.id}_connections`);
    
    if (savedBlocks && savedConnections) {
      setBlocks(JSON.parse(savedBlocks));
      setConnections(JSON.parse(savedConnections));
    } else {
      setBlocks([]);
      setConnections([]);
    }
    
    setSelectedBlock(null);
    setDraggingConnection(null);
    
    console.log('Project opened:', projectData);
  }, []);

  // Go back to dashboard
  const handleBackToDashboard = useCallback(() => {
    // Save current project state
    if (project) {
      saveToRecentProjects(project, blocks.length, connections.length);
      localStorage.setItem(`project_${project.id}_blocks`, JSON.stringify(blocks));
      localStorage.setItem(`project_${project.id}_connections`, JSON.stringify(connections));
    }
    
    setCurrentView('dashboard');
    setProject(null);
    setBlocks([]);
    setConnections([]);
    setSelectedBlock(null);
    setDraggingConnection(null);
    
    // Clear current project from localStorage
    localStorage.removeItem('currentProject');
    localStorage.removeItem('currentBlocks');
    localStorage.removeItem('currentConnections');
  }, [project, blocks, connections, saveToRecentProjects]);

  // Export workflow as JSON
  const handleExportWorkflow = useCallback(() => {
    if (!project) {
      alert('No project to export');
      return;
    }

    const workflowData = {
      project: {
        ...project,
        lastModified: new Date().toISOString()
      },
      workflow: {
        blocks,
        connections
      },
      metadata: {
        exportedAt: new Date().toISOString(),
        blockCount: blocks.length,
        connectionCount: connections.length,
        version: '1.0.0'
      }
    };

    const dataStr = JSON.stringify(workflowData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `${project.name.replace(/[^a-z0-9]/gi, '_')}_workflow.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Update recent projects with current stats
    saveToRecentProjects(project, blocks.length, connections.length);
    
    console.log('Workflow exported successfully');
  }, [project, blocks, connections, saveToRecentProjects]);

  // Import workflow from JSON
  const handleImportWorkflow = useCallback((event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        
        // Validate the imported data structure
        if (!importedData.project || !importedData.workflow) {
          throw new Error('Invalid workflow file format');
        }

        // Update project info
        const importedProject = {
          ...importedData.project,
          id: uuidv4(), // Generate new ID for imported project
          lastModified: new Date().toISOString()
        };
        
        setProject(importedProject);
        setCurrentView('workflow');

        // Update workflow data
        setBlocks(importedData.workflow.blocks || []);
        setConnections(importedData.workflow.connections || []);
        setSelectedBlock(null);
        setDraggingConnection(null);
        
        // Save to recent projects
        saveToRecentProjects(
          importedProject, 
          importedData.workflow.blocks?.length || 0, 
          importedData.workflow.connections?.length || 0
        );
        
        console.log('Workflow imported successfully:', importedData);
        alert('Workflow imported successfully!');
      } catch (error) {
        console.error('Error importing workflow:', error);
        alert('Error importing workflow: ' + error.message);
      }
    };
    reader.readAsText(file);
    
    // Reset file input
    event.target.value = '';
  }, [saveToRecentProjects]);

  // Trigger file input
  const triggerImport = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  // Start new project
  const handleNewProject = useCallback(() => {
    if (blocks.length > 0 || connections.length > 0) {
      const confirmNew = window.confirm(
        'Are you sure you want to start a new project? This will clear your current workflow.'
      );
      if (!confirmNew) return;
    }
    
    // Save current project if exists
    if (project) {
      saveToRecentProjects(project, blocks.length, connections.length);
    }
    
    setProject(null);
    setBlocks([]);
    setConnections([]);
    setSelectedBlock(null);
    setDraggingConnection(null);
    setCurrentView('project-form');
    setShowProjectForm(true);
  }, [project, blocks, connections, saveToRecentProjects]);

  // Handle import from dashboard
  useEffect(() => {
    const handleImportFromDashboard = (event) => {
      handleImportWorkflow(event.detail);
    };

    window.addEventListener('importWorkflow', handleImportFromDashboard);
    return () => window.removeEventListener('importWorkflow', handleImportFromDashboard);
  }, [handleImportWorkflow]);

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

  // Render different views based on currentView state
  const renderCurrentView = () => {
    if (currentView === 'dashboard') {
      return (
        <Dashboard 
          onCreateProject={handleShowCreateProject}
          onOpenProject={handleOpenProject}
        />
      );
    }

    if (currentView === 'project-form' || showProjectForm) {
      return (
        <ProjectCreationForm
          onCreateProject={handleCreateProject}
          onCancel={() => {
            setShowProjectForm(false);
            setCurrentView('dashboard');
          }}
        />
      );
    }

    if (currentView === 'workflow') {
      return (
        <div className="app">
          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImportWorkflow}
            style={{ display: 'none' }}
          />
          
          <header className="app-header">
            <div className="header-left">
              <button 
                className="btn btn-outline back-btn"
                onClick={handleBackToDashboard}
                title="Back to Dashboard"
              >
                <span>←</span> Dashboard
              </button>
              <div className="header-title">
                <h1>Workflow Editor</h1>
                {project && (
                  <div className="project-info">
                    <span className="project-name">{project.name}</span>
                    <span className="project-meta">by {project.author} • {project.category}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="app-controls">
              <button 
                className="btn btn-outline"
                onClick={handleNewProject}
                title="Start new project"
              >
                <span>🆕</span> New Project
              </button>
              
              <button 
                className="btn btn-outline"
                onClick={triggerImport}
                title="Import workflow from JSON"
              >
                <span>📁</span> Import
              </button>
              
              <button 
                className="btn btn-primary"
                onClick={handleExportWorkflow}
                disabled={!project || (blocks.length === 0 && connections.length === 0)}
                title="Export workflow as JSON"
              >
                <span>💾</span> Export
              </button>
              
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  const confirmClear = window.confirm('Are you sure you want to clear all blocks and connections?');
                  if (confirmClear) {
                    setBlocks([]);
                    setConnections([]);
                    setSelectedBlock(null);
                    setDraggingConnection(null);
                  }
                }}
                disabled={blocks.length === 0 && connections.length === 0}
                title="Clear all blocks and connections"
              >
                <span>🗑️</span> Clear All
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

    return null;
  };

  return renderCurrentView();
}

export default App;
