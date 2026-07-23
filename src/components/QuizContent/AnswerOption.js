import React from 'react'
import styles from '../style.module.css'
import { choseOption } from "../shared/features/quizSlice"
import { useDispatch, useSelector } from 'react-redux'

export default function AnswerOption({ optionText }) {
    const dispatch = useDispatch();
    const answeredQuestionsData =  useSelector((state) => state.quiz.answeredQuestions);
    const currentQuestionIndexData = useSelector((state) => state.quiz.currentQuestionIndex);



    const handleAnswerClick = () => {
        dispatch(choseOption(optionText));
    } 



    const setOptionClass = () => {
        const answeredQuestion = answeredQuestionsData.findLast((question) => question[currentQuestionIndexData]);

        if (answeredQuestion?.option === optionText) {
                return `${styles.optionButton} ${styles.answered}`;

        }
        return `${styles.optionButton}`
    }

return (
    <button className={setOptionClass()} onClick={handleAnswerClick}>
        <span>{optionText}</span>
    </button>
)
}
