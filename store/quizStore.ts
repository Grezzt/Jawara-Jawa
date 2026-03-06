// @/store/quizStore.ts
import { create } from 'zustand';
import { KOSAKATA, type Tingkatan } from '@/data/kosaKataJawa';

// Quiz question type
export type QuizQuestion = {
    id: number;
    question: string;
    options: string[];
    correctAnswer: number;
    level: string;
};

// Question type configuration
export type QuestionType = {
    from: Tingkatan;
    to: Tingkatan;
    label: string;
};

export const ALL_QUESTION_TYPES: QuestionType[] = [
    { from: "indo", to: "ngoko", label: "indo → ngoko" },
    { from: "indo", to: "krama", label: "indo → krama" },
    { from: "indo", to: "kramaInggil", label: "indo → krama inggil" },
    { from: "ngoko", to: "indo", label: "ngoko → indo" },
    { from: "ngoko", to: "krama", label: "ngoko → krama" },
    { from: "ngoko", to: "kramaInggil", label: "ngoko → krama inggil" },
    { from: "krama", to: "indo", label: "krama → indo" },
    { from: "krama", to: "ngoko", label: "krama → ngoko" },
    { from: "krama", to: "kramaInggil", label: "krama → krama inggil" },
    { from: "kramaInggil", to: "indo", label: "krama inggil → indo" },
    { from: "kramaInggil", to: "ngoko", label: "krama inggil → ngoko" },
    { from: "kramaInggil", to: "krama", label: "krama inggil → krama" },
];

// Shuffle array helper
function shuffleArray<T>(array: T[]): T[] {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

// Generate random quiz questions
function generateQuizQuestions(
    count: number = 10,
    questionTypes: QuestionType[],
    shuffleQuestions: boolean = true,
    shuffleOptions: boolean = true
): QuizQuestion[] {
    const questions: QuizQuestion[] = [];
    const usedWords = new Set<string>();

    // If no question types selected, use all
    const typesToUse = questionTypes.length > 0 ? questionTypes : ALL_QUESTION_TYPES;

    // Conditionally shuffle the vocabulary data
    const vocabToUse = shuffleQuestions ? shuffleArray(KOSAKATA) : [...KOSAKATA];

    for (let i = 0; i < Math.min(count, vocabToUse.length); i++) {
        const word = vocabToUse[i];

        // Skip if already used
        if (usedWords.has(word.id)) continue;
        usedWords.add(word.id);

        // Pick a random question type from selected types
        const questionType = typesToUse[Math.floor(Math.random() * typesToUse.length)];

        const questionWord = word[questionType.from];
        const correctAnswer = word[questionType.to];

        // Generate wrong answers from other words
        const wrongAnswers: string[] = [];
        const otherWords = vocabToUse.filter(w => w.id !== word.id);

        for (let j = 0; j < otherWords.length && wrongAnswers.length < 3; j++) {
            const wrongAnswer = otherWords[j][questionType.to];
            // Avoid duplicates
            if (wrongAnswer !== correctAnswer && !wrongAnswers.includes(wrongAnswer)) {
                wrongAnswers.push(wrongAnswer);
            }
        }

        // If we don't have enough wrong answers, skip this question
        if (wrongAnswers.length < 3) continue;

        // Combine options
        const allOptions = [correctAnswer, ...wrongAnswers];
        // Conditionally shuffle options
        const finalOptions = shuffleOptions ? shuffleArray(allOptions) : allOptions;
        const correctIndex = finalOptions.indexOf(correctAnswer);

        questions.push({
            id: i + 1,
            question: `Apa bahasa ${questionType.label.split(' → ')[1]} dari '${questionWord}'?`,
            options: finalOptions,
            correctAnswer: correctIndex,
            level: questionType.label,
        });
    }

    return questions;
}

// Quiz store state
interface QuizState {
    // Quiz setup
    isSetupComplete: boolean;
    selectedQuestionTypes: QuestionType[];
    questionCount: number;
    shuffleQuestions: boolean;
    shuffleOptions: boolean;
    isCertificationMode: boolean;

    // Quiz state
    quizQuestions: QuizQuestion[];
    currentQuestion: number;
    selectedAnswer: number | null;
    score: number;
    showResult: boolean;
    answeredQuestions: boolean[];

    // Actions
    toggleQuestionType: (questionType: QuestionType) => void;
    setQuestionCount: (count: number) => void;
    selectRandomQuestionTypes: () => void;
    toggleShuffleQuestions: () => void;
    toggleShuffleOptions: () => void;
    startQuiz: () => void;
    startCertificationQuiz: () => void;
    selectAnswer: (answerIndex: number) => void;
    nextQuestion: () => void;
    restartQuiz: () => void;
    resetSetup: () => void;
}

export const useQuizStore = create<QuizState>((set, get) => ({
    // Initial state
    isSetupComplete: false,
    selectedQuestionTypes: [],
    questionCount: 10,
    shuffleQuestions: true,
    shuffleOptions: true,
    isCertificationMode: false,

    quizQuestions: [],
    currentQuestion: 0,
    selectedAnswer: null,
    score: 0,
    showResult: false,
    answeredQuestions: [],

    // Actions
    toggleQuestionType: (questionType) => {
        const { selectedQuestionTypes } = get();
        const exists = selectedQuestionTypes.some(
            qt => qt.from === questionType.from && qt.to === questionType.to
        );

        if (exists) {
            set({
                selectedQuestionTypes: selectedQuestionTypes.filter(
                    qt => !(qt.from === questionType.from && qt.to === questionType.to)
                ),
            });
        } else {
            set({
                selectedQuestionTypes: [...selectedQuestionTypes, questionType],
            });
        }
    },

    setQuestionCount: (count) => set({ questionCount: count }),

    selectRandomQuestionTypes: () => {
        // Shuffle and select 4 random question types
        const shuffled = [...ALL_QUESTION_TYPES].sort(() => Math.random() - 0.5);
        const randomTypes = shuffled.slice(0, 4);
        set({ selectedQuestionTypes: randomTypes });
    },

    toggleShuffleQuestions: () => set((state) => ({ shuffleQuestions: !state.shuffleQuestions })),

    toggleShuffleOptions: () => set((state) => ({ shuffleOptions: !state.shuffleOptions })),

    startQuiz: () => {
        const { selectedQuestionTypes, questionCount, shuffleQuestions, shuffleOptions } = get();
        const questions = generateQuizQuestions(questionCount, selectedQuestionTypes, shuffleQuestions, shuffleOptions);

        set({
            isSetupComplete: true,
            isCertificationMode: false,
            quizQuestions: questions,
            currentQuestion: 0,
            selectedAnswer: null,
            score: 0,
            showResult: false,
            answeredQuestions: new Array(questions.length).fill(false),
        });
    },

    startCertificationQuiz: () => {
        // Certification mode: 25 questions, all types, shuffle enabled
        const questions = generateQuizQuestions(25, ALL_QUESTION_TYPES, true, true);

        set({
            isSetupComplete: true,
            isCertificationMode: true,
            questionCount: 25,
            selectedQuestionTypes: ALL_QUESTION_TYPES,
            quizQuestions: questions,
            currentQuestion: 0,
            selectedAnswer: null,
            score: 0,
            showResult: false,
            answeredQuestions: new Array(questions.length).fill(false),
        });
    },

    selectAnswer: (answerIndex) => {
        const { currentQuestion, answeredQuestions, quizQuestions, score } = get();

        // Already answered
        if (answeredQuestions[currentQuestion]) return;

        // Check if correct
        const isCorrect = answerIndex === quizQuestions[currentQuestion].correctAnswer;
        const newScore = isCorrect ? score + 1 : score;

        // Mark as answered
        const newAnswered = [...answeredQuestions];
        newAnswered[currentQuestion] = true;

        set({
            selectedAnswer: answerIndex,
            score: newScore,
            answeredQuestions: newAnswered,
        });
    },

    nextQuestion: () => {
        const { currentQuestion, quizQuestions } = get();

        if (currentQuestion < quizQuestions.length - 1) {
            set({
                currentQuestion: currentQuestion + 1,
                selectedAnswer: null,
            });
        } else {
            set({ showResult: true });
        }
    },

    restartQuiz: () => {
        const { selectedQuestionTypes, questionCount, shuffleQuestions, shuffleOptions } = get();
        const questions = generateQuizQuestions(questionCount, selectedQuestionTypes, shuffleQuestions, shuffleOptions);

        set({
            quizQuestions: questions,
            currentQuestion: 0,
            selectedAnswer: null,
            score: 0,
            showResult: false,
            answeredQuestions: new Array(questions.length).fill(false),
        });
    },

    resetSetup: () => {
        set({
            isSetupComplete: false,
            selectedQuestionTypes: [],
            questionCount: 10,
            shuffleQuestions: true,
            shuffleOptions: true,
            isCertificationMode: false,
            quizQuestions: [],
            currentQuestion: 0,
            selectedAnswer: null,
            score: 0,
            showResult: false,
            answeredQuestions: [],
        });
    },
}));
