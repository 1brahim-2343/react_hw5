import React from 'react'
import styles from './components/style.module.css'

export default function QuestionNavigator({questions}) {
  return (
    <section>
        <img src="./IMGS/--dashboard.svg" alt="dashboard" />
        <span>Question Navigator</span>

        <div className={styles.navigatorItemsContainer}>
            {questions.map()}
        </div>
    </section>
  )
}
