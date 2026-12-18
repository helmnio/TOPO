import { useEffect, useRef } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useNavigate } from 'react-router-dom';

import Home from './pages/Home';
import Play from './pages/Play';
import Stats from './pages/Stats';
import Dev from './pages/Dev';
import Example from './pages/Example';
import Control from './pages/Control';
import { ENABLE_TEST_FEATURES } from './config/environment';
import { getLocalDateKey } from './data/puzzles';
import { recordUnfinishedDay } from './utils/unfinishedDay';

// When local midnight passes while the app is open, send everyone back to the
// home page so the new day's puzzle never starts on its own.
function MidnightReset() {
  const navigate = useNavigate();
  const dayRef = useRef(getLocalDateKey());

  useEffect(() => {
    const check = () => {
      const today = getLocalDateKey();
      if (today !== dayRef.current) {
        dayRef.current = today;
        recordUnfinishedDay(today);
        navigate('/', { replace: true });
      }
    };

    const interval = window.setInterval(check, 1000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') check();
    };

    window.addEventListener('focus', check);
    document.addEventListener('visibilitychange', onVisible);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', check);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [navigate]);

  return null;
}

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MidnightReset />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/play" element={<Play />} />
        <Route path="/example" element={<Example />} />
        <Route path="/stats" element={<Stats />} />
        {ENABLE_TEST_FEATURES && <Route path="/dev" element={<Dev />} />}
        {ENABLE_TEST_FEATURES && <Route path="/control" element={<Control />} />}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
