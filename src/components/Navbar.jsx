import { useNavigate } from "react-router-dom";

export default function Navbar({ userName, role, onLogout }) {
  const navigate = useNavigate();
  const roleBadge =
    role === "mentor"
      ? "bg-blue-100 text-blue-700"
      : "bg-green-100 text-green-700";
  const roleLabel = role === "mentor" ? "Mentor" : "Mentee";

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate(role === "mentor" ? "/mentor" : "/mentee")}
          className="flex items-center gap-2.5"
        >
          <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-xs tracking-wide">TCF</span>
          </div>
          <span className="font-semibold text-gray-800 text-sm hidden sm:block">
            The Change Factory
          </span>
        </button>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm text-gray-700 font-medium">{userName}</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${roleBadge}`}>
              {roleLabel}
            </span>
          </div>
          <div className="sm:hidden text-sm text-gray-600 font-medium">{userName.split(" ")[0]}</div>
          <div className="w-px h-4 bg-gray-200" />
          <button
            onClick={onLogout}
            className="text-sm text-gray-400 hover:text-gray-700 transition-colors duration-150"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  );
}
