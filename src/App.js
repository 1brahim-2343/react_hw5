import './App.css';
import Header from './components/Header';
import QuestionPanel from './components/QuizContent/QuestionPanel';
import styles from './components/style.module.css';
import questions from './components/shared/Questions.json'

function App() {
  return (
    <div className={styles.appJs}>
      <Header />
      <QuestionPanel />
    </div>
  );
}

export default App;
