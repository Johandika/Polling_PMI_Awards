import { Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Vote from './pages/Vote';
import CreatePoll from './pages/CreatePoll';
import Results from './pages/Results';

function App() {
  return (
    <div className="min-h-screen">
      <Toaster position="top-center" reverseOrder={false} />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Vote />} />
          <Route path="/create" element={<CreatePoll />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;