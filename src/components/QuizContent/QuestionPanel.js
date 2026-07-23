import React from 'react'
import styles from '../style.module.css'
import QuestionProgress from './QuestionProgress'
import QuestionCard from './QuestionCard'
import ExplanationPanel from './ExplanationPanel';


export default function QuestionPanel({setIsResultVisible}) {
    return (
        <section className={styles.questionPanel}>
            <QuestionProgress/>
            <QuestionCard setIsResultVisible = {setIsResultVisible}/>
            <ExplanationPanel/>

        </section>
    )
}
