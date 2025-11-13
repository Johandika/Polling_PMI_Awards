import { useState, useEffect } from 'react';
import axios from 'axios';
import { TrophyIcon, FireIcon, SpeakerWaveIcon } from '@heroicons/react/24/solid';

interface Result {
  name: string;
  points: number;
}

interface QuestionResult {
  id: number;
  text: string;
  results: Result[];
  respondentCount: number;
}

const getTrophy = (index: number) => {
  if (index === 0) return <TrophyIcon className="h-8 w-8 text-yellow-400" />;
  if (index === 1) return <TrophyIcon className="h-8 w-8 text-gray-400" />;
  if (index === 2) return <TrophyIcon className="h-8 w-8 text-yellow-600" />;
  return <span className="font-bold text-lg w-8 text-center text-gray-500">{index + 1}</span>;
};

const Results = () => {
  const [questionResults, setQuestionResults] = useState<QuestionResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const playCheerSound = () => {
    const audio = new Audio('/sounds/short-crowd-cheer-6713.mp3');
    audio.play();
  };

  const playAnjay = () => {
    const audio = new Audio('/sounds/anjay.mp3');
    audio.play();
  };

  useEffect(() => {
    const fetchResults = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/results');
        setQuestionResults(response.data.questions || []);
        setError('');
      } catch (err) {
        setError('Gagal memuat hasil. Coba refresh halaman ya.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, []);

  if (loading) {
    return <div className="text-center p-10 font-bold text-2xl text-primary">Loading Results...</div>;
  }

  if (error) {
    return <div className="text-center p-10 text-red-500 font-bold">{error}</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black text-text-dark drop-shadow-lg">Hasil Voting Terkini</h1>
        <p className="text-gray-500 mt-2">Lihat siapa yang paling populer!</p>
      </div>
      {questionResults.length === 0 ? (
        <div className="text-center bg-white p-10 rounded-2xl shadow-fun">
          <p className="text-gray-500 font-bold text-xl">Belum ada hasil untuk ditampilkan.</p>
          <p className="text-gray-400 mt-2">Jadilah yang pertama untuk vote!</p>
        </div>
      ) : (
        <div className="space-y-12">
          {questionResults.map((q) => (
            <div key={q.id} className="bg-white p-8 rounded-2xl shadow-fun transform transition-transform hover:scale-[1.02]">
              <div className="flex justify-between items-center mb-2">
                <h2 className="text-2xl font-bold text-text-dark">{q.text}</h2>
                <div className='flex flex-row gap-4'>

                  <div className='p-0.5 rounded-3xl border-2 border-blue-500 relative'>
                    <div className='absolute -right-2 -top-2 border-white border-0.5 border bg-blue-500 w-6 h-6 flex justify-center text-white rounded-full'>2</div>
                    <button
                      onClick={playAnjay}
                      className="shrink-0 bg-accent text-text-dark p-2 rounded-full hover:bg-secondary transform hover:scale-110 transition-transform"
                      aria-label="Play cheer sound"
                    >
                      <SpeakerWaveIcon className="h-6 w-6" />
                    </button>
                  </div>
                  <div className='p-0.5 rounded-3xl border-2 border-yellow-500 relative'>
                    <div className='absolute -right-2 -top-2 border-white border-0.5 border bg-yellow-500 w-6 h-6 flex justify-center text-white rounded-full'>1</div>
                    <button
                      onClick={playCheerSound}
                      className="shrink-0 bg-accent text-text-dark p-2 rounded-full hover:bg-secondary transform hover:scale-110 transition-transform"
                      aria-label="Play cheer sound"
                    >
                      <SpeakerWaveIcon className="h-6 w-6" />
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                Total Responden: <span className="font-bold text-primary">{q.respondentCount}</span>
              </p>
              {q.results.length > 0 ? (
                <ul className="space-y-4">
                  {q.results.map((res, index) => (
                    <li
                      key={res.name}
                      className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border-l-8 border-secondary transition-all hover:bg-secondary/20"
                    >
                      <div className="flex items-center">
                        <div className="w-10">{getTrophy(index)}</div>
                        <span className="font-bold text-gray-800 ml-4 text-lg">{res.name}</span>
                      </div>
                      <div className="flex items-center gap-2 font-bold text-xl text-primary bg-primary/10 px-4 py-2 rounded-full">
                        {res.points}
                        <FireIcon className="h-5 w-5 text-red-500" />
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-500 italic text-center p-4">Belum ada vote untuk pertanyaan ini.</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Results;
