import React from 'react'
import styles from '../style.module.css'
import { useSelector } from "react-redux";



export default function QuestionProgress() {
    const currentQuestionData = useSelector((state)=> state.quiz.currentQuestionIndex)
    const questionsData = useSelector((state)=> state.quiz.questions)

    const currentQuestion = currentQuestionData + 1;
    const totalQuestions = questionsData.length;
    const progress = String(currentQuestion / totalQuestions * 100);
    const formattedProgress = progress === "100" ? progress : progress.slice(0,2)
    return (
        <div className={styles.questionProgress}>
            <span>Question {currentQuestion} of {totalQuestions}</span>
            <div className={styles.progressBarContainer}>
                <div className={styles.progressBar} style={{ width: `${progress}%` }}>
                </div>
            </div>
            <span>{formattedProgress}%</span>
        </div>
    )
}
