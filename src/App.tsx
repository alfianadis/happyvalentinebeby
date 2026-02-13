import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AudioProvider } from './context/AudioContext';
import { CRTMonitor } from './components/layout/CRTMonitor';
import Home from './pages/Home';
import Message from './pages/Message';
import Gallery from './pages/Gallery';
import Game from './pages/Game';

function App() {
  return (
    <AudioProvider>
      <Router>
        <CRTMonitor>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/message" element={<Message />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/game" element={<Game />} />
          </Routes>
        </CRTMonitor>
      </Router>
    </AudioProvider>
  );
}

export default App;
