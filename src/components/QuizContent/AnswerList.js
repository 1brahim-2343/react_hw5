import styles from '../style.module.css'
import AnswerOption from './AnswerOption'

export default function AnswerList({ options }) {
    return (
        <section className={styles.answerList}>
            {options.map((option, index) =>
            (
                <AnswerOption key={index} optionText={option} />)
            )}
        </section>
    )
}
