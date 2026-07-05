import React from 'react'
import styles from './style.module.css'

export default function Header() {
    return (
        <section className={styles.header}>
            <div className={styles.headerLeft}>
                <button className={styles.hamburgerButton}>
                    <img src="./IMGS/--hamburger-menu.svg" alt="hamburgerMenu" />
                </button>
                <img src="./IMGS/document.svg" alt="document icon" />
                <div className={styles.headerContent}>
                    <h2>React Fundamentals Test</h2> {/*Title*/}
                    <span>20 Questions</span> {/*Total questions*/}
                </div>
            </div>

        </section>
    )
}
