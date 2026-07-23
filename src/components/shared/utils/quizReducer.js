// export default function quizReducer(state, action) {
//     switch (action.type) {
//         case ("select_option"): {
//             return {
//                 ...state,
//                 answers: {
//                     ...state.answers,
//                     questionId: action.id,
//                     option: action.option
//                 },
//                 answeredQuestions: [
//                     ...state.answeredQuestions,
//                     action.id
//                 ]
//             }
//         }
//         case ("next_question"): {
//             return {
//                 ...state,
//                 currentQuestion: state.currentQuestion + 1,
//                 visitedQuestions: [...state.visitedQuestions, state.currentQuestion]
//             }
//         }
//     }
// }
