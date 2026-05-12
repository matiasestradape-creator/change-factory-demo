import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import Navbar from "../components/Navbar";
import PageWrapper from "../components/PageWrapper";

const REWARD_ICONS = {
  "reward-1": "🏅",
  "reward-2": "📜",
  "reward-3": "🎯",
};

const REWARD_DESCRIPTIONS = {
  "reward-1": "A digital badge recognizing your communication skills",
  "reward-2": "An official certificate of path completion",
  "reward-3": "An extra one-on-one session with Carlos",
};

function ConfirmModal({ reward, currentPoints, onConfirm, onCancel }) {
  const remaining = currentPoints - reward.cost;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/40" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm space-y-4">
        <h2 className="text-lg font-bold text-gray-900">Confirm Redemption</h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          You're about to redeem{" "}
          <span className="font-semibold text-gray-800">{reward.title}</span> for{" "}
          <span className="font-semibold text-green-700">{reward.cost} points</span>. You
          currently have <span className="font-semibold">{currentPoints} points</span>. After
          redemption you'll have{" "}
          <span className="font-semibold">{remaining} points</span>.
        </p>
        <div className="flex gap-3 pt-1">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors"
          >
            Confirm Redemption
          </button>
        </div>
      </div>
    </div>
  );
}

function Toast({ visible }) {
  return (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-gray-900 text-white text-sm font-medium shadow-lg transition-all duration-300 whitespace-nowrap ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      🎉 Reward redeemed! Check with your coordinator for delivery details.
    </div>
  );
}

function RewardCard({ reward, canAfford, isRedeemed, points, onRedeem }) {
  const icon = REWARD_ICONS[reward.id] ?? "🎁";
  const description = REWARD_DESCRIPTIONS[reward.id] ?? "";
  const shortfall = reward.cost - points;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col gap-4 hover:shadow-md hover:border-gray-200 transition-all duration-150">
      <div className="text-5xl text-center">{icon}</div>

      <div className="text-center space-y-1">
        <p className="font-bold text-gray-800 leading-snug">{reward.title}</p>
        <p className="text-xs text-gray-400 leading-relaxed">{description}</p>
        <span className="inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-500 mt-1">
          {reward.type.charAt(0).toUpperCase() + reward.type.slice(1)}
        </span>
      </div>

      <p className={`text-2xl font-bold text-center ${canAfford && !isRedeemed ? "text-green-600" : "text-gray-300"}`}>
        {reward.cost} pts
      </p>

      {isRedeemed ? (
        <div className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-50 border border-green-200">
          <span className="text-green-600 font-semibold text-sm">✓ Redeemed</span>
        </div>
      ) : canAfford ? (
        <button
          onClick={() => onRedeem(reward)}
          className="py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition-colors duration-150"
        >
          Redeem for {reward.cost} pts
        </button>
      ) : (
        <button
          disabled
          className="py-2.5 rounded-xl bg-gray-100 text-gray-400 text-sm font-semibold cursor-not-allowed"
        >
          Need {shortfall} more pts
        </button>
      )}
    </div>
  );
}

export default function StorePage() {
  const { currentUser, points, rewards, redeemedRewards, redeemReward, logout } = useApp();
  const navigate = useNavigate();

  const [pendingReward, setPendingReward] = useState(null);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    document.title = "Rewards Store · The Change Factory";
  }, []);

  useEffect(() => {
    if (!currentUser || currentUser.role !== "mentee") {
      navigate("/login", { replace: true });
    }
  }, [currentUser, navigate]);

  if (!currentUser || currentUser.role !== "mentee") return null;

  const allRedeemed = rewards.length > 0 && rewards.every((r) => redeemedRewards.includes(r.id));

  function handleRedeemClick(reward) {
    setPendingReward(reward);
  }

  function handleConfirm() {
    if (!pendingReward) return;
    const success = redeemReward(pendingReward.id);
    setPendingReward(null);
    if (!success) return;
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  }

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
        {/* Back link */}
        <button
          onClick={() => navigate("/mentee")}
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-gray-700 transition-colors"
        >
          <span>←</span>
          <span>Back to My Path</span>
        </button>

        {/* Header */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-gray-900">Rewards Store</h1>
          <p className="text-sm text-gray-400">
            Earn points by completing tasks and redeem them for rewards
          </p>
        </div>

        {/* Points balance card */}
        <div className="rounded-2xl bg-gradient-to-br from-green-600 to-green-700 px-6 py-5 text-white shadow-md flex items-center justify-between gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold tracking-tight">{points}</span>
              <span className="text-green-200 font-medium">points available</span>
            </div>
            <p className="text-green-100 text-xs mt-1">Complete tasks to earn more points</p>
          </div>
          <span className="text-4xl">💰</span>
        </div>

        {/* Rewards grid or all-redeemed state */}
        <section className="pb-10">
          {allRedeemed ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center space-y-3">
              <div className="text-5xl">🎁</div>
              <p className="font-semibold text-gray-700">You've redeemed everything available!</p>
              <p className="text-sm text-gray-400">More rewards coming soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {rewards.map((reward) => (
                <RewardCard
                  key={reward.id}
                  reward={reward}
                  canAfford={points >= reward.cost}
                  isRedeemed={redeemedRewards.includes(reward.id)}
                  points={points}
                  onRedeem={handleRedeemClick}
                />
              ))}
            </div>
          )}
        </section>
      </PageWrapper>

      {pendingReward && (
        <ConfirmModal
          reward={pendingReward}
          currentPoints={points}
          onConfirm={handleConfirm}
          onCancel={() => setPendingReward(null)}
        />
      )}

      <Toast visible={showToast} />
    </div>
  );
}
