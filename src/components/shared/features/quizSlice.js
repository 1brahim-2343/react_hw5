import questionData from "../Questions.json";
import { createSlice } from "@reduxjs/toolkit";

const firstCorrectAnswer = questionData[0].correctAnswer;

const initialState = {
    questions: [...questionData],
    currentQuestionIndex: 0,
    visitedQuestions: [0],
    answeredQuestions: [],
    isLastQuestion: false,
    isFirstQuestion: true,
    currentCorrectAnswer: firstCorrectAnswer,
    result: {}
}

const quizSlice = createSlice({
    name: "quiz",
    initialState,
    reducers: {
        nextQuestion: (state) => {
            if (state.questions.length - state.currentQuestionIndex > 1) {
                state.currentQuestionIndex += 1;
                if (state.questions.length - state.currentQuestionIndex === 1) {
                    state.isLastQuestion = true;
                }
                state.isFirstQuestion = false;

                state.currentCorrectAnswer = state.questions[state.currentQuestionIndex].correctAnswer;
            }
            else {
                state.isLastQuestion = true;
            }
            return;
        },
        previousQuestion: (state) => {
            if (state.currentQuestionIndex > 0) {
                state.currentQuestionIndex -= 1;
                if (state.currentQuestionIndex === 0) {
                    state.isFirstQuestion = true;
                }
                state.isLastQuestion = false;
                state.currentCorrectAnswer = state.questions[state.currentQuestionIndex].correctAnswer;

            }
            else {
                state.isFirstQuestion = true;
            }
        },
        choseOption: (state, action) => {
            const optionText = action.payload;
            let answeredQuestion = state.answeredQuestions.findLast((question) => question[state.currentQuestionIndex]);

            if (state.currentCorrectAnswer === optionText) {

                if (answeredQuestion) {
                    state.answeredQuestions = state.answeredQuestions.filter((q) => q.option !== answeredQuestion.option);
                    state.answeredQuestions.push(
                        {
                            [state.currentQuestionIndex]: "Correct",
                            option: optionText
                        })

                }
                else {
                    state.answeredQuestions.push({ [state.currentQuestionIndex]: "Correct", option: optionText });
                }

            }
            else {
                if (answeredQuestion) {
                    state.answeredQuestions = state.answeredQuestions.filter((q) => q.option !== answeredQuestion.option);
                    state.answeredQuestions.push(
                        {
                            [state.currentQuestionIndex]: "Incorrect",
                            option: optionText
                        })
                }
                else {
                    state.answeredQuestions.push({ [state.currentQuestionIndex]: "Incorrect", option: optionText });
                }
            }
        },
        toggleBookmarked: (state, action) => {
            const question = state.questions.find(
                q => q.id === action.payload
            );

            if (question) {
                question.bookmarked = !question.bookmarked;
            }
        },
        getResult: (state) => {
            const totalQuestions = questionData.length;
            let incorrect = 0;
            let correct = 0;
            const unanswered = totalQuestions - state.answeredQuestions.length;

            for (let index = 0; index < state.answeredQuestions.length; index++) {
                const element = state.answeredQuestions[index];
                if (element[index]  === "Incorrect") {
                    incorrect++;
                }
                else if (element[index]  === "Correct") {
                    correct++;
                }
            };
            state.result = {
                totalCount: totalQuestions,
                incorrectCount: incorrect,
                correctCount: correct,
                unansweredCount: unanswered
            }
        }
    }
})

export const {
    nextQuestion,
    choseOption,
    toggleBookmarked,
    previousQuestion,
    getResult
} = quizSlice.actions;



export default quizSlice.reducer;