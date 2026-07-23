import React from 'react'
import styles from '../style.module.css'
import { useSelector } from 'react-redux'

export default function ExplanationPanel() {
    const questions = useSelector((state)=>state.quiz.questions);
    const currentQuestionId = useSelector((state)=>state.quiz.currentQuestionIndex);

    const currentQuestion = questions[currentQuestionId];

    return (
        <section className={styles.explanationPanel}>
            <img src="./IMGS/--light-bulb.svg" alt="idea icon" className={styles.ideaIcon} />
            <div className={styles.explanationPanelTextContainer}>
                <h3>Explanation</h3>
                <p>
                   {currentQuestion.explanation}
                </p>
            </div>
        </section>
    )
}
