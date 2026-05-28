/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { Map } from './Map';
import { Timeline } from './Timeline';
import { DetailPanel } from './DetailPanel';
import { ReferencePanel } from './ReferencePanel';
import { Compass } from './Compass';
import { landmarks } from '../data/landmarks';
import type { Landmark } from '../data/landmarks';
import './index.css';

function App() {
  const [selectedYear, setSelectedYear] = useState(1400);
  const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(0);

  // Filter landmarks by selected year
  const filteredLandmarks = landmarks.filter(
    landmark => landmark.construction_year_start <= selectedYear
  );

  const handleSelectLandmark = (landmark: Landmark) => {
    setSelectedLandmark(landmark);
  };

  const handleCountryClick = (country: string | null) => {
    setSelectedCountry(country);
  };

  return (
    <div className="relative w-full h-screen bg-[#F5F1E8] overflow-hidden">
      <Map
        landmarks={filteredLandmarks}
        onSelectLandmark={handleSelectLandmark}
        onVisibleInViewChange={setVisibleCount}
        selectedLandmarkId={selectedLandmark?.id}
        selectedCountry={selectedCountry}
        onCountryClick={handleCountryClick}
      />
      
      <Timeline
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
      />
      
      {selectedLandmark && (
        <DetailPanel
          landmark={selectedLandmark}
          onClose={() => setSelectedLandmark(null)}
        />
      )}
      
      <ReferencePanel
        totalLandmarks={landmarks.length}
        visibleLandmarks={filteredLandmarks.length}
        visibleInView={visibleCount}
      />
      
      <Compass />
      <Analytics />
    </div>
  );
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
