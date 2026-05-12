import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import MenteePage from "./pages/MenteePage";
import MentorPage from "./pages/MentorPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import MentorTaskReviewPage from "./pages/MentorTaskReviewPage";
import StorePage from "./pages/StorePage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/mentee" element={<MenteePage />} />
        <Route path="/mentee/task/:taskId" element={<TaskDetailPage />} />
        <Route path="/mentee/store" element={<StorePage />} />
        <Route path="/mentor" element={<MentorPage />} />
        <Route path="/mentor/review/:taskId" element={<MentorTaskReviewPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
