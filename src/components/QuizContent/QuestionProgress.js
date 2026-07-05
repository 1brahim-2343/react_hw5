import React from 'react'
import styles from '../style.module.css'

export default function QuestionProgress() {
    return (
        <div className={styles.questionProgress}>
            <span>Question 1 of 20</span> {/*Current question, total questions*/}
            <div className={styles.progressBarContainer}>
                <div className={styles.progressBar} style={{width: "5%"}}> {/*Current / total*100 */}

                </div>
            </div>
            <span>5%</span> {/*Current / total*100 */}
        </div>
    )
}
