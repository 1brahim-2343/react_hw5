import React, { useRef } from 'react'
import styles from '../style.module.css'
import AnswerList from './AnswerList';



export default function QuestionCard() {
    const bookmarkRef = useRef();
    const bookmarkClicked = useRef(false);

    const setFilledBookmark = () => {
        bookmarkRef.current.src = './IMGS/--filled-bookmark.svg';
    }
    const setOutlineBookmark = () => {
        if (!bookmarkClicked.current)
            bookmarkRef.current.src = './IMGS/--bookmark.svg';
    }
    const saveClickedBookmark = () => {
        if (!bookmarkClicked.current)
            setFilledBookmark();
        else
            setOutlineBookmark();
        bookmarkClicked.current = !bookmarkClicked.current;
        {/*set question as bookmarked or vice versa*/ }
    }
    return (
        <section className={styles.questionCard}>
            <div className={styles.questionCardTop}>
                <span>Question 1</span>
                <button className={styles.reviewMarkContainer}
                    onMouseEnter={setFilledBookmark}
                    onMouseLeave={setOutlineBookmark}
                    onClick={saveClickedBookmark}>
                    <img src="./IMGS/--bookmark.svg" alt="bookmark" ref={bookmarkRef} />
                    <span>Mark for Review</span>
                </button>
            </div>
            <h3 className={styles.questionTitle}>A train passes a station platform in 36 seconds and a man
                standing on the platform in 20 seconds. If the speed of the
                train is 54 km/hr, what is the length of the platform?</h3>
            <AnswerList />
            <button className={styles.nextButton}>
                Next
                <img src="./IMGS/--next.svg" alt="next Icon" />
            </button>
        </section>
    )
}
