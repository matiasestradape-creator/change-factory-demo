export const mentor = {
  id: "mentor-1",
  name: "Carlos Mendoza",
  role: "mentor",
};

export const mentee = {
  id: "mentee-1",
  name: "Sofia Ramirez",
  age: 16,
  role: "mentee",
};

export const pairing = {
  mentorId: "mentor-1",
  menteeId: "mentee-1",
};

export const path = {
  id: "path-1",
  name: "Leadership & Communication",
  menteeId: "mentee-1",
  status: "active",
};

export const initialTasks = [
  {
    id: "task-1",
    pathId: "path-1",
    title: "Write your personal purpose statement",
    category: "Soft Skills",
    points: 20,
    status: "approved",
    submission: {
      type: "text",
      evidence: "My purpose is to inspire those around me by leading with empathy, curiosity, and a commitment to continuous growth.",
    },
    mentorFeedback: null,
  },
  {
    id: "task-2",
    pathId: "path-1",
    title: "Read an article and summarize 3 key ideas",
    category: "Academic",
    points: 15,
    status: "approved",
    submission: {
      type: "text",
      evidence: "I read an article about effective communication. Key ideas: (1) Active listening builds trust. (2) Non-verbal cues carry more weight than words. (3) Clarity and brevity make messages more impactful.",
    },
    mentorFeedback: null,
  },
  {
    id: "task-3",
    pathId: "path-1",
    title: "Practice speaking in front of a mirror for 5 minutes daily for 3 days",
    category: "Habits",
    points: 10,
    status: "approved",
    submission: {
      type: "text",
      evidence: "I completed all 3 days. I noticed I speak too fast when nervous and started working on slowing down and making eye contact with my reflection.",
    },
    mentorFeedback: null,
  },
  {
    id: "task-4",
    pathId: "path-1",
    title: "Record a 1-minute video introducing yourself",
    category: "Exploration",
    points: 25,
    status: "submitted",
    submission: {
      type: "text",
      evidence: "I recorded the video and uploaded it to Google Drive: [link]. It was nerve-wracking but I did it!",
    },
    mentorFeedback: null,
  },
  {
    id: "task-5",
    pathId: "path-1",
    title: "Interview someone you admire",
    category: "Soft Skills",
    points: 30,
    status: "pending",
    submission: null,
    mentorFeedback: null,
  },
];

export const initialRewards = [
  {
    id: "reward-1",
    title: "Achievement Badge: Communicator",
    type: "digital",
    cost: 30,
  },
  {
    id: "reward-2",
    title: "Completion Certificate",
    type: "digital",
    cost: 50,
  },
  {
    id: "reward-3",
    title: "Bonus Mentoring Session",
    type: "experience",
    cost: 80,
  },
];
