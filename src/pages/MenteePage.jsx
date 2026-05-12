import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { path } from "../data/seedData";
import Navbar from "../components/Navbar";
import PageWrapper from "../components/PageWrapper";

const CATEGORY_COLORS = {
  Academic: "bg-blue-100 text-blue-700",
  Habits: "bg-green-100 text-green-700",
  "Soft Skills": "bg-purple-100 text-purple-700",
  Exploration: "bg-orange-100 text-orange-700",
};

const STATUS_CONFIG = {
  approved: { label: "✓ Approved", className: "bg-green-100 text-green-700" },
  submitted: { label: "⏳ Under Review", className: "bg-yellow-100 text-yellow-700" },
  needs_changes: { label: "✏️ Needs Changes", className: "bg-orange-100 text-orange-700" },
  pending: { label: "○ Pending", className: "bg-gray-100 text-gray-500" },
};

function TaskCard({ task, onNavigate }) {
  const [showReviewMsg, setShowReviewMsg] = useState(false);
  const statusCfg = STATUS_CONFIG[task.status] || STATUS_CONFIG.pending;
  const categoryCls = CATEGORY_COLORS[task.category] || "bg-gray-100 text-gray-600";
  const isApproved = task.status === "approved";

  function handleClick() {
    if (isApproved) return;
    if (task.status === "submitted") {
      setShowReviewMsg(true);
      setTimeout(() => setShowReviewMsg(false), 3000);
      return;
    }
    onNavigate(task.id);
  }

  return (
    <div
      onClick={handleClick}
      className={`bg-white rounded-xl border p-4 transition-all duration-150 ${
        isApproved
          ? "border-green-100 cursor-default"
          : "border-gray-100 hover:border-gray-200 hover:shadow-sm cursor-pointer"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5 w-5">
          {isApproved && (
            <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center">
              <span className="text-green-600 text-xs font-bold">✓</span>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <p className={`font-medium leading-snug ${isApproved ? "text-gray-400" : "text-gray-800"}`}>
            {task.title}
          </p>

          <div className="flex items-center gap-2 flex-wrap mt-2">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryCls}`}>
              {task.category}
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusCfg.className}`}>
              {statusCfg.label}
            </span>
            <span className="ml-auto text-sm font-bold text-gray-500 flex-shrink-0">
              {task.points} pts
            </span>
          </div>

          {task.status === "needs_changes" && task.mentorFeedback && (
            <div className="mt-3 p-3 rounded-lg bg-orange-50 border border-orange-100">
              <p className="text-xs font-semibold text-orange-500 mb-1">Mentor feedback</p>
              <p className="text-sm text-orange-800">{task.mentorFeedback}</p>
            </div>
          )}

          {showReviewMsg && (
            <p className="mt-3 text-sm text-yellow-700 bg-yellow-50 border border-yellow-100 px-3 py-2 rounded-lg">
              ⏳ Your submission is waiting for mentor review.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function MenteePage() {
  const { currentUser, tasks, points, logout } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "My Path · The Change Factory";
  }, []);

  useEffect(() => {
    if (!currentUser || currentUser.role !== "mentee") {
      navigate("/login", { replace: true });
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== "mentee") return null;

  const approvedCount = tasks.filter((t) => t.status === "approved").length;
  const totalTasks = tasks.length;
  const progressPct = Math.round((approvedCount / totalTasks) * 100);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="fade-in min-h-screen bg-gray-50">
      <Navbar
        userName={currentUser.name}
        role="mentee"
        onLogout={handleLogout}
      />

      <PageWrapper className="space-y-6">
        {/* Points & Progress Card */}
        <div className="rounded-2xl bg-gradient-to-br from-green-600 to-green-700 p-6 text-white shadow-md">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <p className="text-green-200 text-sm font-medium">Available Points</p>
              <div className="flex items-baseline gap-1.5 mt-0.5">
                <span className="text-5xl font-bold tracking-tight">{points}</span>
                <span className="text-green-200 text-lg font-medium">pts</span>
              </div>

              <div className="mt-5 space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-green-100 font-medium truncate mr-2">{path.name}</span>
                  <span className="text-white font-semibold flex-shrink-0">
                    {approvedCount} of {totalTasks} tasks
                  </span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-2.5">
                  <div
                    className="bg-white rounded-full h-2.5 transition-all duration-700"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="text-green-100 text-xs">
                  Keep going! You're more than halfway there.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate("/mentee/store")}
              className="flex-shrink-0 bg-white/20 hover:bg-white/30 border border-white/30 text-white font-semibold text-sm px-4 py-2 rounded-xl transition-colors duration-150 whitespace-nowrap"
            >
              Visit Store →
            </button>
          </div>
        </div>

        {/* Tasks Section */}
        <section>
          <h2 className="text-lg font-bold text-gray-800 mb-3">My Tasks</h2>
          <div className="space-y-2.5">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onNavigate={(id) => navigate(`/mentee/task/${id}`)}
              />
            ))}
          </div>
        </section>

        {/* Streak & Motivation */}
        <section className="pb-8">
          <div className="bg-white rounded-xl border border-gray-100 divide-y divide-gray-50">
            <div className="flex items-center gap-3 p-4">
              <span className="text-2xl">🔥</span>
              <div>
                <p className="font-semibold text-gray-800 text-sm">3-day streak</p>
                <p className="text-xs text-gray-400 mt-0.5">Keep it up, Sofia!</p>
              </div>
            </div>
            <blockquote className="px-5 py-4 text-sm text-gray-400 italic text-center">
              "The secret of getting ahead is getting started."
              <cite className="block mt-1 text-xs not-italic text-gray-300">— Mark Twain</cite>
            </blockquote>
          </div>
        </section>
      </PageWrapper>
    </div>
  );
}
