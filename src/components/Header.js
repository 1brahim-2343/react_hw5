import React from 'react'
import styles from './style.module.css'
import { useSelector } from 'react-redux'

export default function Header() {
    const questions = useSelector((state)=> state.quiz.questions);

    return (
        <section className={styles.header}>
            <div className={styles.headerLeft1}>
                <button className={styles.hamburgerButton}>
                    <img src="./IMGS/--hamburger-menu.svg" alt="hamburgerMenu" />
                </button>
                <img src="./IMGS/document.svg" alt="document icon" />
                <div className={styles.headerContent}>
                    <h2>React Fundamentals Test</h2>
                    <span>{questions.length} Questions</span>
                </div>
            </div>

        </section>
    )
}
