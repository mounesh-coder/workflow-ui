import React, { useState, useEffect } from 'react';
import '../styles/Dashboard.css';

const Dashboard = ({ onCreateProject, onOpenProject }) => {
  const [recentProjects, setRecentProjects] = useState([]);
  const [stats, setStats] = useState({
    totalProjects: 0,
    totalWorkflows: 0,
    totalBlocks: 0,
    totalConnections: 0
  });

  useEffect(() => {
    // Load recent projects from localStorage
    const savedProjects = JSON.parse(localStorage.getItem('recentProjects') || '[]');
    setRecentProjects(savedProjects.slice(0, 6)); // Show last 6 projects
    
    // Calculate stats
    const totalProjects = savedProjects.length;
    const totalWorkflows = savedProjects.filter(p => p.hasWorkflow).length;
    const totalBlocks = savedProjects.reduce((sum, p) => sum + (p.blockCount || 0), 0);
    const totalConnections = savedProjects.reduce((sum, p) => sum + (p.connectionCount || 0), 0);
    
    setStats({ totalProjects, totalWorkflows, totalBlocks, totalConnections });
  }, []);

  const handleCreateProject = () => {
    onCreateProject();
  };

  const handleOpenProject = (project) => {
    onOpenProject(project);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'general': '📋',
      'automation': '🤖',
      'data-processing': '📊',
      'business': '💼',
      'integration': '🔗',
      'ai-ml': '🧠'
    };
    return icons[category] || '📋';
  };

  const getInitials = (name) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {/* Header */}
        <header className="dashboard-header">
          <div className="header-content">
            <div className="welcome-section">
              <h1>Welcome to Workflow Studio</h1>
              <p>Create, manage, and execute your workflows with ease</p>
            </div>
            <div className="header-actions">
              <button 
                className="btn btn-primary create-project-btn"
                onClick={handleCreateProject}
              >
                <span>➕</span>
                Create New Project
              </button>
            </div>
          </div>
        </header>

        {/* Stats Cards */}
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📁</div>
              <div className="stat-content">
                <h3>{stats.totalProjects}</h3>
                <p>Total Projects</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">⚡</div>
              <div className="stat-content">
                <h3>{stats.totalWorkflows}</h3>
                <p>Active Workflows</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🧩</div>
              <div className="stat-content">
                <h3>{stats.totalBlocks}</h3>
                <p>Workflow Blocks</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🔗</div>
              <div className="stat-content">
                <h3>{stats.totalConnections}</h3>
                <p>Connections</p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="dashboard-main">
          {/* Recent Projects */}
          <section className="recent-projects-section">
            <div className="section-header">
              <h2>Recent Projects</h2>
              {recentProjects.length > 0 && (
                <button className="btn btn-outline view-all-btn">
                  View All ({recentProjects.length})
                </button>
              )}
            </div>
            
            {recentProjects.length > 0 ? (
              <div className="projects-grid">
                {recentProjects.map((project) => (
                  <div 
                    key={project.id} 
                    className="project-card"
                    onClick={() => handleOpenProject(project)}
                  >
                    <div className="project-header">
                      <div className="project-avatar">
                        <span>{getCategoryIcon(project.category)}</span>
                      </div>
                      <div className="project-info">
                        <h3>{project.name}</h3>
                        <p className="project-category">{project.category}</p>
                      </div>
                    </div>
                    
                    <div className="project-description">
                      <p>{project.description}</p>
                    </div>
                    
                    <div className="project-stats">
                      <div className="stat-item">
                        <span className="stat-label">Blocks:</span>
                        <span className="stat-value">{project.blockCount || 0}</span>
                      </div>
                      <div className="stat-item">
                        <span className="stat-label">Connections:</span>
                        <span className="stat-value">{project.connectionCount || 0}</span>
                      </div>
                    </div>
                    
                    <div className="project-footer">
                      <div className="project-author">
                        <div className="author-avatar">
                          {getInitials(project.author)}
                        </div>
                        <span>{project.author}</span>
                      </div>
                      <div className="project-date">
                        {formatDate(project.lastModified || project.createdAt)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📋</div>
                <h3>No Projects Yet</h3>
                <p>Create your first workflow project to get started with building automated processes</p>
                <button 
                  className="btn btn-primary"
                  onClick={handleCreateProject}
                >
                  <span>🚀</span>
                  Create Your First Project
                </button>
              </div>
            )}
          </section>

          {/* Quick Actions */}
          <section className="quick-actions-section">
            <div className="section-header">
              <h2>Quick Actions</h2>
            </div>
            
            <div className="quick-actions-grid">
              <div className="action-card" onClick={handleCreateProject}>
                <div className="action-icon">🆕</div>
                <h3>New Project</h3>
                <p>Start a new workflow project from scratch</p>
              </div>
              
              <div className="action-card" onClick={() => document.getElementById('import-file').click()}>
                <div className="action-icon">📥</div>
                <h3>Import Workflow</h3>
                <p>Import an existing workflow from JSON file</p>
              </div>
              
              <div className="action-card">
                <div className="action-icon">📚</div>
                <h3>Templates</h3>
                <p>Choose from pre-built workflow templates</p>
              </div>
              
              <div className="action-card">
                <div className="action-icon">📖</div>
                <h3>Documentation</h3>
                <p>Learn how to build effective workflows</p>
              </div>
            </div>
          </section>
        </div>
      </div>
      
      {/* Hidden file input for import */}
      <input
        id="import-file"
        type="file"
        accept=".json"
        style={{ display: 'none' }}
        onChange={(e) => {
          // This will be handled by the parent component
          const event = new CustomEvent('importWorkflow', { detail: e });
          window.dispatchEvent(event);
        }}
      />
    </div>
  );
};

export default Dashboard;
