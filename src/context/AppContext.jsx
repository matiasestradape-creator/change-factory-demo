import { createContext, useContext, useState } from "react";
import {
  mentor,
  mentee,
  initialTasks,
  initialRewards,
} from "../data/seedData";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [tasks, setTasks] = useState(initialTasks);
  const [points, setPoints] = useState(45);
  const [rewards] = useState(initialRewards);
  const [redeemedRewards, setRedeemedRewards] = useState([]);

  function login(role) {
    setCurrentUser(role === "mentor" ? mentor : mentee);
  }

  function logout() {
    setCurrentUser(null);
  }

  function submitEvidence(taskId, evidenceText) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              status: "submitted",
              submission: { type: "text", evidence: evidenceText },
            }
          : task
      )
    );
  }

  function approveTask(taskId) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task;
        setPoints((pts) => pts + task.points);
        return { ...task, status: "approved", mentorFeedback: null };
      })
    );
  }

  function requestChanges(taskId, feedback) {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? { ...task, status: "needs_changes", mentorFeedback: feedback }
          : task
      )
    );
  }

  function redeemReward(rewardId) {
    const reward = rewards.find((r) => r.id === rewardId);
    if (!reward || points < reward.cost) return false;
    setPoints((pts) => pts - reward.cost);
    setRedeemedRewards((prev) => [...prev, rewardId]);
    return true;
  }

  return (
    <AppContext.Provider
      value={{
        currentUser,
        tasks,
        points,
        rewards,
        redeemedRewards,
        login,
        logout,
        submitEvidence,
        approveTask,
        requestChanges,
        redeemReward,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
