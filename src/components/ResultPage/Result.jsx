import React from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { BarChart } from "@mui/x-charts/BarChart";
import styles from "../style.module.css";
import { useSelector } from "react-redux";

export default function ResultPage() {
  const resultData = useSelector((state) => state.quiz.result);

  const totalQuestions = resultData.totalCount;
  const incorrectCount = resultData.incorrectCount;
  const unansweredCount = resultData.unansweredCount;
  const correctCount = resultData.correctCount;

  const percentage =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const getFeedback = () => {
    if (percentage >= 80)
      return {
        title: "Outstanding!",
        desc: "You have a strong mastery of React concepts.",
        badgeClass: styles.badgeSuccess,
      };
    if (percentage >= 50)
      return {
        title: "Good Job!",
        desc: "Solid foundation, but a quick review will make you perfect.",
        badgeClass: styles.badgeWarning,
      };
    return {
      title: "Keep Practicing!",
      desc: "Review the explanations to strengthen your understanding.",
      badgeClass: styles.badgeDanger,
    };
  };

  const feedback = getFeedback();

  const pieData = [
    { id: 0, value: correctCount, label: "Correct", color: "#10b981" },
    { id: 1, value: incorrectCount, label: "Incorrect", color: "#ef4444" },
    { id: 2, value: unansweredCount, label: "Unanswered", color: "#94a3b8" },
  ];

  const barData = [
    { category: "Correct", count: correctCount },
    { category: "Incorrect", count: incorrectCount },
    { category: "Skipped", count: unansweredCount },
  ];

  return (
    <section className={styles.resultPanel}>
      <div className={styles.resultHeader}>
        <div className={styles.headerLeft}>
          <div className={feedback.badgeClass}>{feedback.title}</div>
          <h1 className={styles.scoreTitle}>
            You scored{" "}
            <span className={styles.highlightText}>{correctCount}</span> out of{" "}
            {totalQuestions}
          </h1>
          <p className={styles.scoreDesc}>{feedback.desc}</p>
        </div>
      </div>

      <div className={styles.statsGrid}>
        <div className={`${styles.statCard} ${styles.statCardSuccess}`}>
          <span className={styles.statLabel}>Correct Answers</span>
          <div className={styles.statValueGroup}>
            <span className={styles.statNumber}>{correctCount}</span>
            <span className={styles.statSubText}>/ {totalQuestions}</span>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statCardDanger}`}>
          <span className={styles.statLabel}>Incorrect Answers</span>
          <div className={styles.statValueGroup}>
            <span className={styles.statNumber}>{incorrectCount}</span>
            <span className={styles.statSubText}>/ {totalQuestions}</span>
          </div>
        </div>

        <div className={`${styles.statCard} ${styles.statCardPrimary}`}>
          <span className={styles.statLabel}>Overall Accuracy</span>
          <div className={styles.statValueGroup}>
            <span className={styles.statNumber}>{percentage}%</span>
          </div>
        </div>
      </div>

      <div className={styles.chartsContainer}>
        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Answer Distribution</h3>
          <div className={styles.chartWrapper}>
            <PieChart
              series={[
                {
                  data: pieData,
                  innerRadius: 45,
                  outerRadius: 85,
                  paddingAngle: 4,
                  cornerRadius: 6,
                  highlightScope: { faded: "global", highlighted: "item" },
                  faded: {
                    innerRadius: 30,
                    additionalRadius: -5,
                    color: "gray",
                  },
                },
              ]}
              height={220}
              margin={{ top: 10, bottom: 10, left: 10, right: 10 }}
              slotProps={{
                legend: {
                  direction: "column",
                  position: { vertical: "middle", horizontal: "right" },
                  labelStyle: {
                    fontSize: 13,
                    fill: "#4b5563",
                    fontFamily: "sans-serif",
                  },
                },
              }}
            />
          </div>
        </div>

        <div className={styles.chartCard}>
          <h3 className={styles.chartTitle}>Performance Metrics</h3>
          <div className={styles.chartWrapper}>
            <BarChart
              dataset={barData}
              xAxis={[{ scaleType: "band", dataKey: "category" }]}
              series={[
                {
                  dataKey: "count",
                  color: "#4b63e8",
                  valueFormatter: (value) => `${value} questions`,
                },
              ]}
              height={220}
              borderRadius={8}
              margin={{ top: 20, bottom: 30, left: 40, right: 20 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
