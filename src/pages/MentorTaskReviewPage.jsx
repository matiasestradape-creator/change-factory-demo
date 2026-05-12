import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

const CATEGORY_COLORS = {
  Academic: "bg-blue-100 text-blue-700",
  Habits: "bg-green-100 text-green-700",
  "Soft Skills": "bg-purple-100 text-purple-700",
  Exploration: "bg-orange-100 text-orange-700",
};

function renderEvidenceWithLinks(text) {
  const parts = text.split(/(https?:\/\/\S+)/g);
  return parts.map((part, i) =>
    /^https?:\/\//.test(part) ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline break-all"
      >
        {part}
      </a>
    ) : (
      part
    )
  );
}

export default function MentorTaskReviewPage() {
  const { taskId } = useParams();
  const { currentUser, tasks, approveTask, requestChanges } = useApp();
  const navigate = useNavigate();

  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [result, setResult] = useState(null); // "approved" | "feedback_sent"
  const [acting, setActing] = useState(false);

  const task = tasks.find((t) => t.id === taskId);

  useEffect(() => {
    document.title = "Review Task · The Change Factory";
  }, []);

  useEffect(() => {
    if (!currentUser || currentUser.role !== "mentor" || !task) {
      navigate("/login", { replace: true });
    }
  }, [currentUser, task, navigate]);

  if (!currentUser || currentUser.role !== "mentor" || !task) return null;

  const categoryCls = CATEGORY_COLORS[task.category] || "bg-gray-100 text-gray-600";
  const evidence = task.submission?.evidence ?? "";

  function handleApprove() {
    if (acting) return;
    setActing(true);
    approveTask(task.id);
    setResult("approved");
    setTimeout(() => navigate("/mentor"), 2000);
  }

  function handleSendFeedback() {
    if (acting || !feedback.trim()) return;
    setActing(true);
    requestChanges(task.id, feedback);
    setResult("feedback_sent");
    setTimeout(() => navigate("/mentor"), 2000);
  }

  return (
    <div className="fade-in min-h-screen bg-gray-50">
      {/* Back nav */}
      <div className="max-w-4xl mx-auto px-4 pt-6">
        <button
          onClick={() => navigate("/mentor")}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          <span>←</span>
          <span>Back to Dashboard</span>
        </button>
      </div>

      {/* Task header */}
      <div className="max-w-4xl mx-auto px-4 pt-4 pb-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Task Review
        </p>
        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${categoryCls} mb-3`}>
          {task.category}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
          {task.title}
        </h1>
        <div className="flex items-center gap-1.5 mt-3 text-sm">
          <span>⭐</span>
          <span className="font-bold text-gray-800">{task.points}</span>
          <span className="text-gray-400">pts</span>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="max-w-4xl mx-auto px-4 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">

        {/* LEFT — Task Info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              What was assigned
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">{task.title}</p>
          </div>
          <hr className="border-gray-100" />
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Evidence type
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="text-base">📝</span>
              <span>Written reflection or link</span>
            </div>
          </div>
          <hr className="border-gray-100" />
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Points to award
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl">⭐</span>
              <span className="text-3xl font-bold text-gray-800">{task.points}</span>
              <span className="text-sm text-gray-400">pts</span>
            </div>
          </div>
        </div>

        {/* RIGHT — Sofia's submission + review actions */}
        <div className="space-y-4">

          {/* Submission */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Sofia's submission
            </h2>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <span className="text-green-700 font-bold text-xs">SR</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">Sofia Ramirez</p>
                <p className="text-xs text-gray-400">submitted 2 hours ago</p>
              </div>
            </div>

            <blockquote className="border-l-4 border-blue-200 bg-gray-50 rounded-r-xl px-4 py-3">
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                {renderEvidenceWithLinks(evidence)}
              </p>
            </blockquote>
          </div>

          {/* Review Actions */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Your decision
            </h2>

            {result === "approved" && (
              <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
                <span className="text-2xl">🎉</span>
                <p className="text-sm font-semibold text-green-800">
                  Task approved! Sofia earned {task.points} pts
                </p>
              </div>
            )}

            {result === "feedback_sent" && (
              <div className="flex items-center gap-3 p-4 bg-orange-50 border border-orange-200 rounded-xl">
                <span className="text-xl">✉️</span>
                <p className="text-sm font-semibold text-orange-800">
                  Feedback sent to Sofia
                </p>
              </div>
            )}

            {!result && (
              <>
                <div className="flex gap-3">
                  <button
                    onClick={handleApprove}
                    disabled={acting}
                    className="flex-1 py-3 rounded-xl bg-green-600 text-white font-semibold text-sm hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150"
                  >
                    ✓ Approve & Award Points
                  </button>
                  <button
                    onClick={() => !acting && setShowFeedbackForm((v) => !v)}
                    disabled={acting}
                    className={`flex-1 py-3 rounded-xl font-semibold text-sm border transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed ${
                      showFeedbackForm
                        ? "bg-orange-50 border-orange-300 text-orange-700"
                        : "bg-orange-50 border-orange-200 text-orange-700 hover:bg-orange-100"
                    }`}
                  >
                    {showFeedbackForm ? "✕ Cancel" : "Request Changes"}
                  </button>
                </div>

                {showFeedbackForm && (
                  <div className="space-y-3 pt-1">
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      rows={4}
                      placeholder="Tell Sofia what to improve or clarify..."
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
                    />
                    <button
                      disabled={!feedback.trim() || acting}
                      onClick={handleSendFeedback}
                      className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-semibold text-sm hover:bg-orange-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
                    >
                      Send Feedback
                    </button>
                  </div>
                )}

                <p className="text-xs text-gray-400 text-center pt-1">
                  Once approved, points are awarded immediately and cannot be undone in this demo.
                </p>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
