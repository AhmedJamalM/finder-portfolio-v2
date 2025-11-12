import React from "react";
import { useNavigate } from "react-router-dom";
import { Folder, ArrowLeft } from "react-feather";

const projectFolders = [
  "Film",
  "Video",
  "Sculpture",
  "Virtual Reality",
  "Music",
  "Animation",
  "Projection",
];

export default function Projects({ darkMode, setDarkMode }) {
  const navigate = useNavigate();

  return (
    <div className="finder-window">
      <div className="finder-toolbar">
        <div className="traffic-lights">
          <span className="red" />
          <span className="yellow" />
          <span className="green" />
        </div>
        <button className="back-button" onClick={() => navigate("/")}>
          <ArrowLeft size={18} /> Back
        </button>
        <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div className="folder-area">
        {projectFolders.map((name, idx) => (
          <div key={idx} className="folder-icon">
            <Folder size={36} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}