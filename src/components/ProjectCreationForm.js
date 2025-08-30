import React, { useState } from 'react';
import '../styles/ProjectCreationForm.css';

const ProjectCreationForm = ({ onCreateProject, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    author: '',
    category: 'general'
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Project name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Project name must be at least 3 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Project description is required';
    }
    
    if (!formData.author.trim()) {
      newErrors.author = 'Author name is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const projectData = {
        ...formData,
        name: formData.name.trim(),
        description: formData.description.trim(),
        author: formData.author.trim(),
        createdAt: new Date().toISOString(),
        lastModified: new Date().toISOString()
      };
      
      onCreateProject(projectData);
    }
  };

  const categories = [
    { value: 'general', label: 'General' },
    { value: 'automation', label: 'Automation' },
    { value: 'data-processing', label: 'Data Processing' },
    { value: 'business', label: 'Business Process' },
    { value: 'integration', label: 'Integration' },
    { value: 'ai-ml', label: 'AI/ML Pipeline' }
  ];

  return (
    <div className="project-creation-overlay">
      <div className="project-creation-form">
        <div className="form-header">
          <h2>Create New Workflow Project</h2>
          <p>Enter the basic information for your new workflow project</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">
              Project Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter project name"
              className={errors.name ? 'error' : ''}
              maxLength={50}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">
              Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe what this workflow will do"
              rows={4}
              className={errors.description ? 'error' : ''}
              maxLength={500}
            />
            {errors.description && <span className="error-message">{errors.description}</span>}
            <small className="char-count">
              {formData.description.length}/500 characters
            </small>
          </div>

          <div className="form-group">
            <label htmlFor="author">
              Author <span className="required">*</span>
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleInputChange}
              placeholder="Your name"
              className={errors.author ? 'error' : ''}
              maxLength={50}
            />
            {errors.author && <span className="error-message">{errors.author}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
            >
              {categories.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
            >
              Create Project
            </button>
          </div>
        </form>

        <div className="form-info">
          <div className="info-item">
            <span className="info-icon">🆔</span>
            <span>A unique project ID will be automatically generated</span>
          </div>
          <div className="info-item">
            <span className="info-icon">💾</span>
            <span>You can export and import your workflow as JSON files</span>
          </div>
          <div className="info-item">
            <span className="info-icon">🔄</span>
            <span>Projects can be shared and collaborated on</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCreationForm;
