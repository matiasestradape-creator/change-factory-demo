import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { path, mentee } from "../data/seedData";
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

export default function MentorPage() {
  const { currentUser, tasks, points, logout } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Mentor Dashboard · The Change Factory";
  }, []);

  useEffect(() => {
    if (!currentUser || currentUser.role !== "mentor") {
      navigate("/login", { replace: true });
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== "mentor") return null;

  const approvedCount = tasks.filter((t) => t.status === "approved").length;
  const submittedTasks = tasks.filter((t) => t.status === "submitted");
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
        role="mentor"
        onLogout={handleLogout}
      />

      <PageWrapper className="space-y-6">
        {/* Section 1 — Summary banner */}
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white shadow-md">
          <p className="text-blue-200 text-xs font-semibold uppercase tracking-wider mb-1">
            Overview
          </p>
          <h2 className="text-xl font-bold mb-5">Your Mentees</h2>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-white/15 rounded-xl px-4 py-3 text-center">
              <p className="text-2xl font-bold">1</p>
              <p className="text-blue-100 text-xs mt-0.5">active mentee</p>
            </div>
            <div className="bg-white/15 rounded-xl px-4 py-3 text-center">
              <p className="text-2xl font-bold">{approvedCount}</p>
              <p className="text-blue-100 text-xs mt-0.5">tasks approved</p>
            </div>
            <div className="bg-white/15 rounded-xl px-4 py-3 text-center">
              <p className="text-2xl font-bold">{submittedTasks.length}</p>
              <p className="text-blue-100 text-xs mt-0.5">pending review</p>
            </div>
          </div>
        </div>

        {/* Section 2 — Mentee card */}
        <div
          onClick={() =>
            document.getElementById("pending-review")?.scrollIntoView({ behavior: "smooth" })
          }
          className="bg-white rounded-2xl border border-gray-100 p-5 cursor-pointer hover:shadow-sm hover:border-gray-200 transition-all duration-150"
        >
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
              <span className="text-green-700 font-bold text-sm">SR</span>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <p className="font-bold text-gray-800">{mentee.name}</p>
                  <p className="text-sm text-gray-400 mt-0.5">
                    Age {mentee.age} · {path.name} path
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-sm font-bold text-gray-600">{points} pts</span>
                  {submittedTasks.length > 0 && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-yellow-100 text-yellow-700">
                      ⏳ {submittedTasks.length} to review
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>Path progress</span>
                  <span className="font-semibold text-gray-600">
                    {approvedCount} of {totalTasks} tasks
                  </span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-green-500 rounded-full h-2 transition-all duration-700"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3 — Pending Review */}
        <section id="pending-review">
          <div className="flex items-center gap-2.5 mb-3">
            <h2 className="text-lg font-bold text-gray-800">Pending Review</h2>
            {submittedTasks.length > 0 && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">
                {submittedTasks.length}
              </span>
            )}
          </div>

          {submittedTasks.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center space-y-3">
              <div className="text-5xl">✅</div>
              <p className="font-semibold text-gray-700">All caught up!</p>
              <p className="text-sm text-gray-400">No tasks waiting for review right now.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {submittedTasks.map((task) => {
                const categoryCls = CATEGORY_COLORS[task.category] || "bg-gray-100 text-gray-600";
                const preview = task.submission?.evidence
                  ? task.submission.evidence.slice(0, 100) +
                    (task.submission.evidence.length > 100 ? "…" : "")
                  : "";
                return (
                  <div
                    key={task.id}
                    className="bg-white rounded-2xl border border-yellow-100 p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3 flex-wrap">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 leading-snug">{task.title}</p>
                        <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryCls}`}>
                            {task.category}
                          </span>
                          <span className="text-xs text-gray-400">
                            Submitted by Sofia ·{" "}
                            <span className="text-gray-500">2 hours ago</span>
                          </span>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-gray-600 flex-shrink-0">
                        {task.points} pts
                      </span>
                    </div>

                    {preview && (
                      <p className="text-sm text-gray-500 bg-gray-50 rounded-lg px-3 py-2 italic leading-relaxed">
                        "{preview}"
                      </p>
                    )}

                    <button
                      onClick={() => navigate(`/mentor/review/${task.id}`)}
                      className="w-full sm:w-auto px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors duration-150"
                    >
                      Review →
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 4 — All Tasks Overview */}
        <section className="pb-8">
          <h2 className="text-lg font-bold text-gray-800 mb-3">
            All Tasks — Sofia's Path
          </h2>
          <div className="bg-white rounded-2xl border border-gray-100 divide-y divide-gray-50">
            {tasks.map((task) => {
              const statusCfg = STATUS_CONFIG[task.status] || STATUS_CONFIG.pending;
              const categoryCls = CATEGORY_COLORS[task.category] || "bg-gray-100 text-gray-600";
              return (
                <div key={task.id} className="flex items-center gap-3 px-4 py-3.5">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700 font-medium truncate">{task.title}</p>
                    <span className={`inline-block text-xs font-medium px-1.5 py-0.5 rounded-full mt-1 ${categoryCls}`}>
                      {task.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs font-bold text-gray-400">{task.points} pts</span>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusCfg.className}`}>
                      {statusCfg.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </PageWrapper>
    </div>
  );
}
