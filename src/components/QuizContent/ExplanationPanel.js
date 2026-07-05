import React from 'react'
import styles from '../style.module.css'
export default function ExplanationPanel() {
    return (
        <section className={styles.explanationPanel}>
            <img src="./IMGS/--light-bulb.svg" alt="idea icon" className={styles.ideaIcon} />
            <div className={styles.explanationPanelTextContainer}>
                <h3>Explanation</h3>
                <p>
                    A train passes a station platform in 36 seconds and a man standing on the platform in 20 seconds. If the speed of the train is 54 km/hr, what is the length of the platform?
                </p>
            </div>
        </section>
    )
}
