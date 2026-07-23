import './App.css';
import Header from './components/Header';
import Result from './components/ResultPage/Result';
import Body from './components/QuizContent/Body';
import styles from './components/style.module.css';
import { useState } from 'react';



function App() {

  const [isResultVisible, setIsResultVisible] = useState(false);

  return (
    <div className={styles.appJs}>
      <Header />
      <Body setIsResultVisible = {setIsResultVisible} />
      {isResultVisible && <Result />}
    </div>
  );
}

export default App;
