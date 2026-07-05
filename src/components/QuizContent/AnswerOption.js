import React from 'react'
import styles from '../style.module.css'

export default function AnswerOption({optionText}) {
    return (
        <button className={styles.optionButton}>
            <img src="./IMGS/--outline-circle.svg" alt="circle-outline" />
            <span>{optionText}</span>
        </button>
    )
}
