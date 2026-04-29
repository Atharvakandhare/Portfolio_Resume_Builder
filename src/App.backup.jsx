import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ThemeSelection from './pages/ThemeSelection';
import DataInput from './pages/DataInput';
import PortfolioPreview from './pages/PortfolioPreview';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/themes" element={<ThemeSelection />} />
          <Route path="/editor" element={<DataInput />} />
          <Route path="/preview" element={<PortfolioPreview />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
