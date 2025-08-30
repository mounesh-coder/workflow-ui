# Dynamic Workflow UI

A React-based drag-and-drop workflow builder with a sidebar containing workflow blocks and a main canvas area for building workflows.

## 🎯 Project Overview

This application allows users to create dynamic workflows by dragging workflow blocks from a sidebar onto a canvas and connecting them with edges/connectors.

## 🏗️ Architecture

### Core Components

1. **App.js** - Main application component
2. **Sidebar.js** - Left sidebar containing workflow blocks
3. **Canvas.js** - Main drag-and-drop canvas area
4. **WorkflowBlock.js** - Individual workflow block component
5. **Connection.js** - Edge/connector component
6. **BlockLibrary.js** - Collection of available workflow blocks

### Key Features

- **Drag & Drop**: Drag blocks from sidebar to canvas
- **Block Types**: Different workflow block types (Start, Process, Decision, End, etc.)
- **Connections**: Visual connectors between blocks
- **Responsive Design**: Works on different screen sizes
- **Real-time Updates**: Live preview of workflow changes

## 📁 File Structure

```
workflow-ui/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Sidebar.js
│   │   ├── Canvas.js
│   │   ├── WorkflowBlock.js
│   │   ├── Connection.js
│   │   └── BlockLibrary.js
│   ├── styles/
│   │   ├── App.css
│   │   ├── Sidebar.css
│   │   ├── Canvas.css
│   │   └── WorkflowBlock.css
│   ├── utils/
│   │   └── dragAndDrop.js
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd workflow-ui
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Usage

### Creating a Workflow

1. **Add Blocks**: Drag workflow blocks from the left sidebar to the canvas
2. **Position Blocks**: Click and drag blocks to reposition them on the canvas
3. **Connect Blocks**: Click on connection points to create links between blocks
4. **Delete Blocks**: Right-click on blocks to delete them

### Available Block Types

- **Start Block**: Entry point of the workflow
- **Process Block**: General processing step
- **Decision Block**: Conditional branching
- **Action Block**: Specific actions or tasks
- **End Block**: Exit point of the workflow

## 🔧 Technical Implementation

### State Management

The application uses React's useState and useContext for state management:

- **Blocks State**: Array of workflow blocks with positions and properties
- **Connections State**: Array of connections between blocks
- **Selected State**: Currently selected block or connection

### Drag and Drop

- **HTML5 Drag API**: For dragging blocks from sidebar to canvas
- **Mouse Events**: For repositioning blocks on canvas
- **Touch Events**: For mobile device support

### Styling

- **CSS Grid**: For responsive layout
- **Flexbox**: For component alignment
- **CSS Variables**: For consistent theming
- **Media Queries**: For responsive design

## 🎯 Future Enhancements

- [ ] Save/Load workflows
- [ ] Export workflows as images
- [ ] Undo/Redo functionality
- [ ] Block templates
- [ ] Custom block creation
- [ ] Workflow validation
- [ ] Real-time collaboration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.
