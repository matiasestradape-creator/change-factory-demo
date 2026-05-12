import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function RoleCard({ emoji, name, label, buttonLabel, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-4 p-8 rounded-2xl border-2 border-gray-100 bg-white shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-200 w-full sm:w-64 cursor-pointer group"
    >
      <span className="text-5xl">{emoji}</span>
      <div className="text-center">
        <p className="text-lg font-semibold text-gray-800">{name}</p>
        <p className="text-sm text-gray-400 mt-0.5">{label}</p>
      </div>
      <span className="mt-2 w-full py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold group-hover:bg-green-700 transition-colors duration-150">
        {buttonLabel}
      </span>
    </button>
  );
}

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "The Change Factory — Demo";
  }, []);

  function handleLogin(role) {
    login(role);
    navigate(role === "mentee" ? "/mentee" : "/mentor");
  }

  return (
    <div className="fade-in flex flex-col items-center justify-center min-h-screen bg-white px-4">
      {/* Logo */}
      <div className="flex flex-col items-center gap-3 mb-6">
        <div className="w-16 h-16 rounded-full bg-green-600 flex items-center justify-center shadow-md">
          <span className="text-white font-bold text-xl tracking-wide">TCF</span>
        </div>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">
            The Change Factory
          </h1>
          <p className="text-gray-400 text-sm mt-1 tracking-wide uppercase">
            Mentorship Platform
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="w-full max-w-sm border-t border-gray-100 my-6" />

      {/* Sign-in section */}
      <p className="text-base font-medium text-gray-500 mb-6">Sign in as:</p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-lg justify-center">
        <RoleCard
          emoji="🎓"
          name="Sofia Ramirez"
          label="Mentee · Age 16"
          buttonLabel="Enter as Mentee"
          onClick={() => handleLogin("mentee")}
        />
        <RoleCard
          emoji="⭐"
          name="Carlos Mendoza"
          label="Mentor · Leadership Program"
          buttonLabel="Enter as Mentor"
          onClick={() => handleLogin("mentor")}
        />
      </div>

      {/* Footer */}
      <p className="absolute bottom-6 text-xs text-gray-300">Demo v1.0</p>
    </div>
  );
}
