import { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import SingleSelectEmployee from '../components/SingleSelectEmployee';
import MultiSelectEmployee from '../components/MultiSelectEmployee';
import type { Question, Employee } from '../types';
import { RocketLaunchIcon } from '@heroicons/react/24/solid';

interface Answers {
  [questionId: string]: Employee | Employee[] | null;
}

interface ValidationErrors {
  [questionId: string]: string;
}

const abstainEmployee: Employee = { id: 0, name: 'Abstain (Tidak Memilih)' };

const Vote = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [answers, setAnswers] = useState<Answers>({});
  const [loading, setLoading] = useState(true);
  const [submitError, setSubmitError] = useState('');
  const [validationErrors, setValidationErrors] = useState<ValidationErrors>({});

  const employeesWithAbstain = [abstainEmployee, ...employees];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/api/questions');
        const fetchedQuestions: Question[] = response.data.questions || [];

        const initialAnswers: Answers = {};
        fetchedQuestions.forEach((q) => {
          initialAnswers[q.id] = q.answer_type === 'single' ? null : [];
        });

        setQuestions(fetchedQuestions);
        setEmployees(response.data.employees || []);
        setAnswers(initialAnswers);
        setSubmitError('');

      } catch (err) {
        setSubmitError('Gagal memuat data polling. Coba refresh halaman ya.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAnswerChange = (questionId: number, value: Employee | Employee[] | null) => {
    if (validationErrors[questionId]) {
      setValidationErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[questionId];
        return newErrors;
      });
    }

    setAnswers((prev) => {
      const newAnswers = { ...prev };
      
      if (Array.isArray(value)) {
        const justSelected = value[value.length - 1];
        const previousValue = (prev[questionId] as Employee[]) || [];

        if (justSelected?.id === abstainEmployee.id) {
          newAnswers[questionId] = [abstainEmployee];
        } 
        else if (previousValue.some(e => e.id === abstainEmployee.id)) {
          newAnswers[questionId] = value.filter(e => e.id !== abstainEmployee.id);
        }
        else {
          newAnswers[questionId] = value;
        }
      } else {
        newAnswers[questionId] = value;
      }
      
      return newAnswers;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setValidationErrors({});

    const errors: ValidationErrors = {};
    questions.forEach(q => {
      const answer = answers[q.id];
      const isAnswered = q.answer_type === 'single' 
        ? answer !== null 
        : Array.isArray(answer) && answer.length > 0;
      
      if (!isAnswered) {
        errors[q.id] = 'Harap pilih salah satu opsi.';
      }
    });

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const formattedAnswers = Object.entries(answers).flatMap(([questionId, value]) => {
      if (Array.isArray(value)) {
        return value
          .filter(employee => employee.id !== abstainEmployee.id)
          .map(employee => ({
            questionId: parseInt(questionId, 10),
            employeeName: employee.name,
          }));
      }
      if (value && !Array.isArray(value) && (value as Employee).id !== abstainEmployee.id) {
        return {
          questionId: parseInt(questionId, 10),
          employeeName: (value as Employee).name,
        };
      }
      return [];
    });

    const toastId = toast.loading('Mengirim jawaban...');

    if (formattedAnswers.length === 0) {
      toast.success('Terima kasih! Semua jawaban Anda telah dicatat sebagai abstain.', { id: toastId });
      const initialAnswers: Answers = {};
      questions.forEach((q) => {
        initialAnswers[q.id] = q.answer_type === 'single' ? null : [];
      });
      setAnswers(initialAnswers);
      return;
    }

    try {
      const response = await axios.post('/api/answers', { answers: formattedAnswers });
      toast.success(response.data.message, { id: toastId });

      const initialAnswers: Answers = {};
      questions.forEach((q) => {
        initialAnswers[q.id] = q.answer_type === 'single' ? null : [];
      });
      setAnswers(initialAnswers);

    } catch (err) {
      toast.error('Gagal submit vote. Coba lagi nanti ya.', { id: toastId });
      console.error(err);
    }
  };

  if (loading) {
    return <div className="text-center p-10 font-bold text-2xl text-primary">Loading...</div>;
  }

  if (submitError) {
    return <div className="text-center p-10 text-red-500 font-bold">{submitError}</div>;
  }

  return (
    <div className="container mx-auto p-8">
      <div className='text-center mb-12'>
        <h1 className="text-4xl font-black text-text-dark drop-shadow-lg">PMI Awards 2025</h1>
        <p className="text-gray-700 mt-2 max-w-2xl mx-auto">Jawab dengan jujur ya, datamu aman dan dirahasiakan kok. Ini cuma buat seru-seruan aja. Kalau mau nambahin pertanyaan, hubungi admin!</p>
      </div>
      {questions.length === 0 && !loading ? (
        <div className="text-center bg-white p-10 rounded-2xl shadow-fun">
          <p className="text-gray-500 font-bold text-xl">Yah, belum ada polling yang aktif.</p>
          <p className="text-gray-400 mt-2">Coba cek lagi nanti ya!</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="space-y-8">
            {questions.map((q, index) => (
              <div
                key={q.id}
                className="bg-white p-8 rounded-2xl shadow-fun transition-transform hover:scale-[1.02] relative"
                style={{ zIndex: questions.length - index }}
              >
                <h2 className="text-2xl font-bold mb-6 text-text-dark text-start">{`${index + 1}. ${q.text}`}</h2>
                {q.answer_type === 'single' ? (
                  <SingleSelectEmployee
                    employees={employeesWithAbstain}
                    selected={(answers[q.id] as Employee | null) || null}
                    onChange={(value) => handleAnswerChange(q.id, value)}
                  />
                ) : (
                  <MultiSelectEmployee
                    employees={employeesWithAbstain}
                    selected={(answers[q.id] as Employee[]) || []}
                    onChange={(value) => handleAnswerChange(q.id, value)}
                  />
                )}
                {validationErrors[q.id] && <p className="text-red-500 text-sm mt-2">{validationErrors[q.id]}</p>}
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              type="submit"
              className="
    inline-flex items-center gap-3 
    bg-linear-to-r from-blue-500 to-purple-600 
    text-white font-black py-4 px-8 rounded-full shadow-xl 
    focus:outline-none focus:shadow-outline transition-all duration-300
    hover:scale-[1.05] hover:shadow-2xl hover:shadow-purple-500/50 cursor-pointer
  "
            >
              <RocketLaunchIcon className="h-6 w-6" />
              Kirim Semua Jawaban!
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default Vote;