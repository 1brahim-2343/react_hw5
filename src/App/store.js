import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "../components/shared/features/quizSlice";


export const store = configureStore({
    reducer: {
        quiz: quizReducer
    }
})