export interface Employee {
  id: number;
  name: string;
}

export interface Question {
  id: number;
  text: string;
  answer_type: 'single' | 'multiple';
}
