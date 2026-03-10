import { useState, useEffect, useCallback } from 'react';
import SearchPage from './components/SearchPage';
import RoadmapPage from './components/RoadmapPage';
import LoadingAnimation from './components/LoadingAnimation';
import { generateRoadmap } from './services/ollamaService';

import { saveRoadmap, loadRoadmap, listSavedRoadmaps, deleteRoadmap } from './services/storageService';

export default function App() {
  const [view, setView] = useState('search'); // 'search' | 'loading' | 'roadmap'
  const [currentSkill, setCurrentSkill] = useState('');
  const [roadmapData, setRoadmapData] = useState(null);
  const [savedRoadmaps, setSavedRoadmaps] = useState([]);
  const [error, setError] = useState(null);

  // Load saved roadmaps on mount
  useEffect(() => {
    setSavedRoadmaps(listSavedRoadmaps());
  }, []);

  const refreshSaved = () => setSavedRoadmaps(listSavedRoadmaps());

  const handleSearch = useCallback(async (skill) => {
    setError(null);
    setCurrentSkill(skill);


    // Check if cached and has the new steps format WITH youtube links
    const cached = loadRoadmap(skill);
    if (cached && cached.roadmap?.steps && cached.roadmap.steps[0]?.youtubeSearchQuery) {
      setRoadmapData(cached.roadmap);
      setView('roadmap');
      return;
    }


    setView('loading');
    try {
      const data = await generateRoadmap(skill);
      saveRoadmap(skill, data);
      refreshSaved();
      setRoadmapData(data);
      setView('roadmap');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong. Please try again.');
      setView('search');
    }
  }, []);

  const handleSelectSaved = useCallback((skill) => {
    handleSearch(skill);
  }, [handleSearch]);

  const handleDeleteSaved = useCallback((skill) => {
    deleteRoadmap(skill);
    refreshSaved();
  }, []);

  const handleBack = () => {
    setView('search');
    setRoadmapData(null);
    refreshSaved();
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <button className="logo" onClick={handleBack}>
          <span className="logo-icon">🗺️</span>
          <span>RoadmapAI</span>
        </button>
        <span className="header-caption">AI-Powered Skill Roadmaps</span>
      </header>

      {/* Main content */}
      <main className="app-main">
        {error && (
          <div className="error-banner">
            ⚠️ {error}
          </div>
        )}

        {view === 'loading' && <LoadingAnimation skill={currentSkill} />}

        {view === 'search' && (
          <SearchPage
            onSearch={handleSearch}
            savedRoadmaps={savedRoadmaps}
            onSelectSaved={handleSelectSaved}
            onDeleteSaved={handleDeleteSaved}
          />
        )}

        {view === 'roadmap' && roadmapData && (
          <RoadmapPage
            roadmapData={roadmapData}
            skill={currentSkill}
            onBack={handleBack}
          />
        )}
      </main>
    </div>
  );
}
