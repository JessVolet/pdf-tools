import { Inspector } from './components/LeftPanel/Inspector';
import { Canvas } from './components/CenterPanel/Canvas';
import { StylesPanel } from './components/RightPanel/StylesPanel';
import { FileText, Github } from 'lucide-react';

function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-fwp-600 to-accent-600 flex items-center justify-center">
            <FileText size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-fwp-600 to-accent-600 bg-clip-text text-transparent">
              FWP
            </h1>
            <p className="text-[10px] text-gray-400 -mt-0.5">Document Authoring</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="px-2 py-1 bg-gray-100 rounded-full">v0.1.0</span>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Inspector */}
        <aside className="w-64 flex-shrink-0 sidebar-gradient text-white shadow-xl">
          <Inspector />
        </aside>

        {/* Center Panel - Canvas */}
        <main className="flex-1 overflow-hidden">
          <Canvas />
        </main>

        {/* Right Panel - Styles */}
        <aside className="w-72 flex-shrink-0 bg-white border-l border-gray-200 shadow-lg overflow-hidden">
          <StylesPanel />
        </aside>
      </div>
    </div>
  );
}

export default App;
