import styles from '../style.module.css'
import AnswerOption from './AnswerOption'

export default function AnswerList() {
    const options = ["120m", "240m", "300m", "none"]
    return (
        <section className={styles.answerList}>
            {options.map((option, index) =>
            (
                <AnswerOption key={index} optionText={option} />)
            )}
        </section>
    )
}
