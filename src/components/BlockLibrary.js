const BlockLibrary = {
  // Start Block
  start: {
    type: 'start',
    title: 'Start',
    description: 'Entry point of the workflow',
    icon: '▶️',
    color: '#4CAF50',
    width: 160,
    height: 80,
    connectionPoints: {
      output: { x: 80, y: 80 }
    }
  },

  // Process Block
  process: {
    type: 'process',
    title: 'Process',
    description: 'General processing step',
    icon: '⚙️',
    color: '#2196F3',
    width: 160,
    height: 100,
    connectionPoints: {
      input: { x: 80, y: 0 },
      output: { x: 80, y: 100 }
    }
  },

  // Decision Block
  decision: {
    type: 'decision',
    title: 'Decision',
    description: 'Conditional branching',
    icon: '❓',
    color: '#FF9800',
    width: 160,
    height: 100,
    connectionPoints: {
      input: { x: 80, y: 0 },
      output: { x: 40, y: 100 },
      output2: { x: 120, y: 100 }
    }
  },

  // Action Block
  action: {
    type: 'action',
    title: 'Action',
    description: 'Specific actions or tasks',
    icon: '🔧',
    color: '#9C27B0',
    width: 160,
    height: 100,
    connectionPoints: {
      input: { x: 80, y: 0 },
      output: { x: 80, y: 100 }
    }
  },

  // End Block
  end: {
    type: 'end',
    title: 'End',
    description: 'Exit point of the workflow',
    icon: '⏹️',
    color: '#F44336',
    width: 160,
    height: 80,
    connectionPoints: {
      input: { x: 80, y: 0 }
    }
  },

  // Data Block
  data: {
    type: 'data',
    title: 'Data',
    description: 'Data storage or retrieval',
    icon: '💾',
    color: '#607D8B',
    width: 160,
    height: 100,
    connectionPoints: {
      input: { x: 80, y: 0 },
      output: { x: 80, y: 100 }
    }
  },

  // API Block
  api: {
    type: 'api',
    title: 'API Call',
    description: 'External API integration',
    icon: '🌐',
    color: '#00BCD4',
    width: 160,
    height: 100,
    connectionPoints: {
      input: { x: 80, y: 0 },
      output: { x: 80, y: 100 }
    }
  },

  // Email Block
  email: {
    type: 'email',
    title: 'Send Email',
    description: 'Send email notifications',
    icon: '📧',
    color: '#795548',
    width: 160,
    height: 100,
    connectionPoints: {
      input: { x: 80, y: 0 },
      output: { x: 80, y: 100 }
    }
  },

  // Delay Block
  delay: {
    type: 'delay',
    title: 'Delay',
    description: 'Wait for specified time',
    icon: '⏰',
    color: '#FF5722',
    width: 160,
    height: 100,
    connectionPoints: {
      input: { x: 80, y: 0 },
      output: { x: 80, y: 100 }
    }
  }
};

export default BlockLibrary;
