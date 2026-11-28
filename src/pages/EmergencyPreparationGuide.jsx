
import { useState } from "react";
import "./EmergencyPreparationGuide.css";

function EmergencyPreparationGuide() {
  const [completed, setCompleted] = useState([]);

  const sections = [
    {
      title: "Before Going Outside",
      icon: "🎒",
      tasks: [
        "Charge your mobile phone.",
        "Save important emergency numbers.",
        "Inform a trusted person about your destination.",
        "Keep some emergency money with you.",
        "Plan your route before travelling."
      ]
    },
    {
      title: "During Emergency",
      icon: "🚨",
      tasks: [
        "Stay calm and move towards a safer public place.",
        "Call local emergency services if needed.",
        "Contact a trusted person.",
        "Ask nearby people or authorities for help.",
        "Avoid confronting a threatening person."
      ]
    },
    {
      title: "After Emergency",
      icon: "🛡️",
      tasks: [
        "Move to a safe location.",
        "Inform someone you trust.",
        "Seek medical assistance if needed.",
        "Report the incident if you feel safe to do so.",
        "Keep any relevant evidence safely."
      ]
    }
  ];

  const toggleTask = (task) => {
    setCompleted((prev) =>
      prev.includes(task)
        ? prev.filter((item) => item !== task)
        : [...prev, task]
    );
  };

  const totalTasks = sections.reduce(
    (total, section) => total + section.tasks.length,
    0
  );

  return (
    <div className="emergency-guide">
      <div className="guide-header">
        <h1>Emergency Preparation Guide</h1>
        <p>Stay prepared. Stay aware. Stay safe.</p>
      </div>

      <div className="guide-progress">
        <h3>Your Preparation Progress</h3>
        <p>{completed.length} / {totalTasks} tasks completed</p>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${(completed.length / totalTasks) * 100}%`
            }}
          ></div>
        </div>
      </div>

      <div className="guide-sections">
        {sections.map((section, index) => (
          <div className="guide-card" key={index}>
            <h2>
              {section.icon} {section.title}
            </h2>

            {section.tasks.map((task, taskIndex) => (
              <label className="guide-task" key={taskIndex}>
                <input
                  type="checkbox"
                  checked={completed.includes(task)}
                  onChange={() => toggleTask(task)}
                />
                <span>{task}</span>
              </label>
            ))}
          </div>
        ))}
      </div>

      <button
        className="guide-reset"
        onClick={() => setCompleted([])}
      >
        Reset Checklist
      </button>
    </div>
  );
}

export default EmergencyPreparationGuide;
