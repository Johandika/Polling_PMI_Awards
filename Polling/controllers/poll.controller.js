const { Question, Employee, Answer } = require('../models'); // Import models
const { Op } = require('sequelize'); // Import Op for operators

// API functions

exports.getCreateQuestionFormData = async (req, res) => {
    try {
        const employees = await Employee.findAll({
            attributes: ['id', 'name'],
            order: [['name', 'ASC']]
        });
        res.json({ employees });
    } catch (error) {
        console.error('Error fetching create question form data:', error);
        res.status(500).json({ message: 'Error fetching data.', error: error.message });
    }
};

exports.createQuestion = async (req, res) => {
    const { text, answer_type } = req.body;
    try {
        const newQuestion = await Question.create({ text, answer_type });
        res.status(201).json({ message: 'Question created successfully!', question: newQuestion });
    } catch (error) {
        console.error('Error creating question:', error);
        res.status(500).json({ message: 'Error creating question.', error: error.message });
    }
};

exports.getQuestionsForAnswer = async (req, res) => {
    try {
        const questions = await Question.findAll({
            order: [['createdAt', 'ASC']]
        });
        const employees = await Employee.findAll({
            attributes: ['id', 'name'],
            order: [['name', 'ASC']]
        });

        const formattedQuestions = questions.map(q => ({
            id: q.id,
            text: q.text,
            answer_type: q.answer_type,
            isSingleChoice: q.answer_type === 'single',
        }));

        res.json({ questions: formattedQuestions, employees });
    } catch (error) {
        console.error('Error fetching questions or employees for answer form:', error);
        res.status(500).json({ message: 'Error loading questions or employees.', error: error.message });
    }
};

exports.submitAnswers = async (req, res) => {
    try {
        const { answers } = req.body; // Expecting an array of { questionId, employeeName }
        if (!answers || !Array.isArray(answers) || answers.length === 0) {
            return res.status(400).json({ message: 'No answers provided.' });
        }

        const answersToCreate = answers.map(ans => ({
            questionId: ans.questionId,
            employeeName: ans.employeeName
        }));

        await Answer.bulkCreate(answersToCreate);
        res.status(201).json({ message: 'Answers submitted successfully!' });
    } catch (error) {
        console.error('Error submitting answers:', error);
        res.status(500).json({ message: 'Error submitting answers.', error: error.message });
    }
};

exports.getResults = async (req, res) => {
    try {
        const questions = await Question.findAll({
            order: [['createdAt', 'ASC']],
            include: [{
                model: Answer,
                attributes: ['employeeName']
            }]
        });

        const processedQuestions = questions.map(q => {
            const resultsMap = new Map();
            let respondentCount = 0;

            q.Answers.forEach(answer => {
                resultsMap.set(answer.employeeName, (resultsMap.get(answer.employeeName) || 0) + 1);
            });

            respondentCount = q.Answers.length;

            const results = Array.from(resultsMap.entries()).map(([name, points]) => ({
                name,
                points
            })).sort((a, b) => b.points - a.points); // Sort by points descending

            return {
                id: q.id,
                text: q.text,
                answer_type: q.answer_type,
                results: results,
                respondentCount: respondentCount
            };
        });

        res.json({ questions: processedQuestions });
    } catch (error) {
        console.error('Error fetching results:', error);
        res.status(500).json({ message: 'Error loading results.', error: error.message });
    }
};
