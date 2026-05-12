import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "../context/AppContext";

const CATEGORY_COLORS = {
  Academic: "bg-blue-100 text-blue-700",
  Habits: "bg-green-100 text-green-700",
  "Soft Skills": "bg-purple-100 text-purple-700",
  Exploration: "bg-orange-100 text-orange-700",
};

function EvidenceReadOnly({ evidence }) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-xl px-4 py-3">
      <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{evidence}</p>
    </div>
  );
}

function SubmissionForm({ taskId, initialText, onSubmit }) {
  const [text, setText] = useState(initialText ?? "");
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  function handleSubmit() {
    onSubmit(taskId, text);
    setDone(true);
    setTimeout(() => navigate("/mentee"), 2000);
  }

  if (done) {
    return (
      <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl">
        <span className="text-xl">✅</span>
        <p className="text-sm font-medium text-green-800">
          Submitted! Waiting for Carlos to review.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Your reflection / evidence
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder="Describe what you did, what you learned, or paste a link..."
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
        />
        <p className="text-xs text-gray-400 text-right mt-1">{text.length} characters</p>
      </div>
      <button
        disabled={!text.trim()}
        onClick={handleSubmit}
        className="w-full py-3 rounded-xl bg-green-600 text-white font-semibold text-sm hover:bg-green-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150"
      >
        Submit for Review →
      </button>
    </div>
  );
}

export default function TaskDetailPage() {
  const { taskId } = useParams();
  const { currentUser, tasks, submitEvidence } = useApp();
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === taskId);

  useEffect(() => {
    if (task) {
      document.title = `${task.title} · The Change Factory`;
    }
  }, [task]);

  useEffect(() => {
    if (!currentUser || currentUser.role !== "mentee" || !task) {
      navigate("/login", { replace: true });
    }
  }, [currentUser, task, navigate]);

  if (!currentUser || currentUser.role !== "mentee" || !task) return null;

  const categoryCls = CATEGORY_COLORS[task.category] || "bg-gray-100 text-gray-600";

  return (
    <div className="fade-in min-h-screen bg-gray-50">
      {/* Back nav */}
      <div className="max-w-4xl mx-auto px-4 pt-6">
        <button
          onClick={() => navigate("/mentee")}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          <span>←</span>
          <span>Back to My Path</span>
        </button>
      </div>

      {/* Task header */}
      <div className="max-w-4xl mx-auto px-4 pt-4 pb-6">
        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${categoryCls} mb-3`}>
          {task.category}
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-snug">
          {task.title}
        </h1>
        <div className="flex items-center gap-1.5 mt-3 text-sm">
          <span className="text-base">⭐</span>
          <span className="font-bold text-gray-800">{task.points}</span>
          <span className="text-gray-400">pts upon approval</span>
        </div>
      </div>

      {/* Two-column layout */}
      <div className="max-w-4xl mx-auto px-4 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">

        {/* LEFT — Task Details */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-5">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              What you need to do
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">{task.title}</p>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
              Evidence required
            </h2>
            <div className="flex items-center gap-2 text-sm text-gray-700">
              <span className="text-base">📝</span>
              <span>Written reflection or link</span>
            </div>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Points reward
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl">⭐</span>
              <span className="text-3xl font-bold text-gray-800">{task.points}</span>
              <span className="text-sm text-gray-400 font-medium">pts</span>
            </div>
          </div>
        </div>

        {/* RIGHT — Submission panel */}
        <div>

          {task.status === "approved" && (
            <div className="bg-white rounded-2xl border border-green-100 p-6 space-y-5">
              <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-200">
                <span className="text-2xl leading-none mt-0.5">🎉</span>
                <div>
                  <p className="font-bold text-green-800">This task has been approved!</p>
                  <p className="text-sm text-green-600 mt-1">
                    Points earned:&nbsp;
                    <span className="font-bold">{task.points} pts ⭐</span>
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  Your submission
                </p>
                <EvidenceReadOnly evidence={task.submission?.evidence} />
              </div>
            </div>
          )}

          {task.status === "submitted" && (
            <div className="bg-white rounded-2xl border border-yellow-100 p-6 space-y-5">
              <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-xl border border-yellow-200">
                <span className="text-xl leading-none mt-0.5">⏳</span>
                <div>
                  <p className="font-bold text-yellow-800">
                    Your submission is under review by Carlos
                  </p>
                  <p className="text-sm text-yellow-700 mt-1">
                    You'll be notified once Carlos reviews your work.
                  </p>
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                  Your submission
                </p>
                <EvidenceReadOnly evidence={task.submission?.evidence} />
              </div>
            </div>
          )}

          {task.status === "needs_changes" && (
            <div className="bg-white rounded-2xl border border-orange-100 p-6 space-y-5">
              <div className="flex items-start gap-3 p-4 bg-orange-50 rounded-xl border border-orange-200">
                <span className="text-xl leading-none mt-0.5">✏️</span>
                <div>
                  <p className="font-bold text-orange-800">Carlos requested changes</p>
                  <p className="text-sm text-orange-700 mt-1">
                    Review the feedback below and resubmit — you've got this!
                  </p>
                </div>
              </div>
              {task.mentorFeedback && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    Mentor feedback
                  </p>
                  <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl">
                    <p className="text-sm text-orange-900 leading-relaxed">
                      {task.mentorFeedback}
                    </p>
                  </div>
                </div>
              )}
              <div>
                <SubmissionForm
                  taskId={task.id}
                  initialText={task.submission?.evidence ?? ""}
                  onSubmit={submitEvidence}
                />
              </div>
            </div>
          )}

          {task.status === "pending" && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <SubmissionForm
                taskId={task.id}
                initialText=""
                onSubmit={submitEvidence}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
