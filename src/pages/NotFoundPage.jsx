import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function NotFoundPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Page Not Found · The Change Factory";
  }, []);

  return (
    <div className="fade-in flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 text-center">
      <p className="text-8xl font-bold text-gray-100 select-none">404</p>
      <h1 className="text-2xl font-bold text-gray-800 mt-2">Page not found</h1>
      <p className="text-sm text-gray-400 mt-2 mb-8">
        The page you're looking for doesn't exist.
      </p>
      <button
        onClick={() => navigate("/login")}
        className="px-6 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors duration-150"
      >
        Go to Login
      </button>
    </div>
  );
}
