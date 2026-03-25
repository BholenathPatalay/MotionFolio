import React from 'react';
import { Sidebar } from './components/Sidebar';
import Canvas from './components/Canvas';
import { Properties } from './components/properties';   // ✅ new modular path
import { ExportButton } from './components/ExportButton';

function App() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <Canvas />
      <Properties />
      <ExportButton />
    </div>
  );
}

export default App;