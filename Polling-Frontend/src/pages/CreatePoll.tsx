import { useState } from 'react';
import axios from 'axios';
import { PaperAirplaneIcon, QuestionMarkCircleIcon, ListBulletIcon } from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const CreatePoll = () => {
  const [text, setText] = useState('');
  const [answerType, setAnswerType] = useState('single');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!text.trim()) {
      toast.error('Isi pertanyaan tidak boleh kosong yaa.');
      return;
    }

    const toastId = toast.loading('Menyimpan pertanyaan...');

    try {
      const response = await axios.post('/api/questions', {
        text,
        answer_type: answerType,
      });
      toast.success(response.data.message, { id: toastId });
      setText('');
    } catch (err) {
      toast.error('Gagal membuat polling. Coba lagi nanti ya.', { id: toastId });
      console.error(err);
    }
  };

  return (
    <div className="container mx-auto p-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-black text-text-dark drop-shadow-lg">Buat Pertanyaan Baru</h1>
        <p className="text-gray-500 mt-2">Yuk, bikin polling seru buat acara kantor!</p>
      </div>
      <div className="md:w-8/12 mx-auto bg-white p-8 rounded-2xl shadow-fun transition-transform hover:scale-[1.02]">
        <form onSubmit={handleSubmit}>
          <div className="mb-6 relative">
            <label htmlFor="questionText" className="block text-gray-700 text-sm font-bold mb-2">
              <QuestionMarkCircleIcon className="inline-block h-5 w-5 mr-2 text-primary" />
              Pertanyaan Kamu
            </label>
            <input
              id="questionText"
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="shadow-inner appearance-none border-2 border-gray-200 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-primary focus:ring-0"
              placeholder="Contoh: Siapa yang paling sering telat pas meeting?"
            />
          </div>
          <div className="mb-8 relative">
            <label htmlFor="answerType" className="block text-gray-700 text-sm font-bold mb-2">
              <ListBulletIcon className="inline-block h-5 w-5 mr-2 text-primary" />
              Tipe Jawaban
            </label>
            <select
              id="answerType"
              value={answerType}
              onChange={(e) => setAnswerType(e.target.value)}
              className="shadow-inner appearance-none border-2 border-gray-200 rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:border-primary focus:ring-0"
            >
              <option value="single">Pilihan Tunggal (Hanya bisa pilih satu)</option>
              <option value="multiple">Pilihan Ganda (Bisa pilih banyak)</option>
            </select>
          </div>
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="flex items-center gap-2 bg-accent hover:bg-secondary text-text-dark font-bold py-3 px-6 rounded-full focus:outline-none focus:shadow-outline transform hover:scale-110 transition-transform duration-300 shadow-lg"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
              Simpan Pertanyaan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePoll;
