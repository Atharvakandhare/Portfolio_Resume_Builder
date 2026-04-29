import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Selection from './pages/Selection';
import ThemeSelection from './pages/ThemeSelection';
import DataInput from './pages/DataInput';
import PortfolioPreview from './pages/PortfolioPreview';
import ResumeBuilder from './pages/ResumeBuilder';
import TemplateGallery from './pages/TemplateGallery';
import ResumeOptimizerPage from './pages/ResumeOptimizerPage';
import DynamicPreviewPage from './pages/DynamicPreviewPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/selection" element={<Selection />} />
          <Route path="/templates" element={<TemplateGallery />} />
          <Route path="/optimizer" element={<ResumeOptimizerPage />} />
          <Route path="/themes" element={<ThemeSelection />} />
          <Route path="/editor" element={<DataInput />} />
          <Route path="/resume-builder" element={<ResumeBuilder />} />
          <Route path="/preview" element={<PortfolioPreview />} />
          <Route path="/dynamic-preview" element={<DynamicPreviewPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
