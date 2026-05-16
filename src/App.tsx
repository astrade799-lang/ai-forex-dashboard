/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';
import News from './pages/News';

export default function App() {
  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-[#0f1115]">
        <Sidebar />
        <main className="flex-1 overflow-y-auto px-4 py-8 md:px-12 md:py-12 scroll-smooth">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/analysis" element={<Analysis />} />
            <Route path="/news" element={<News />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
