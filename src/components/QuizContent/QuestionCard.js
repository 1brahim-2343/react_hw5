import React, { useRef } from 'react'
import styles from '../style.module.css'
import AnswerList from './AnswerList';
// import questions from '../shared/Questions.json'
import { useDispatch, useSelector } from 'react-redux';
import { toggleBookmarked, nextQuestion, previousQuestion } from '../shared/features/quizSlice'
import { getResult } from '../shared/features/quizSlice'



export default function QuestionCard({ setIsResultVisible }) {
    const dispatch = useDispatch();

    const currentQuestionIndex = useSelector((state) => state.quiz.currentQuestionIndex);
    const questions = useSelector((state) => state.quiz.questions);
    const isLastQuestion = useSelector((state) => state.quiz.isLastQuestion);
    const isFirstQuestion = useSelector((state) => state.quiz.isFirstQuestion);
    const answeredQuestions = useSelector((state) => state.quiz.answeredQuestions)
    const currentQuizQuestion = questions[currentQuestionIndex];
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
        dispatch(toggleBookmarked(currentQuizQuestion.id))
    }


    const handleNextClick = () => {
        dispatch(nextQuestion());
    }
    const handlePrevClick = () => {
        dispatch(previousQuestion());
    }


    const handleSubmit = () => {
        setIsResultVisible(true);
        dispatch(getResult());
    }

    return (
        <section className={styles.questionCard}>
            <div className={styles.questionCardTop}>
                <span>Question {currentQuestionIndex + 1}</span>
                <button className={styles.reviewMarkContainer}
                    onMouseEnter={setFilledBookmark}
                    onMouseLeave={setOutlineBookmark}
                    onClick={saveClickedBookmark}>
                    <img src="./IMGS/--bookmark.svg" alt="bookmark" ref={bookmarkRef} />
                    <span>Mark for Review</span>
                </button>
            </div>
            <h3 className={styles.questionTitle}>{currentQuizQuestion.question}</h3>
            <AnswerList options={currentQuizQuestion.options} />

            <div className={styles.navigationButtonContainer}>

                <button className={styles.nextButton} onClick={handlePrevClick} disabled={isFirstQuestion} >
                    <img src="./IMGS/--previous.svg" alt="prev Icon" />
                    Prev
                </button>
                <button className={styles.nextButton} onClick={handleNextClick} disabled={isLastQuestion} >
                    Next
                    <img src="./IMGS/--next.svg" alt="next Icon" />
                </button>
                {isLastQuestion &&
                    <button className={styles.submitButton} onClick={handleSubmit}>
                        Submit
                    </button>}
            </div>
        </section>
    )
}
