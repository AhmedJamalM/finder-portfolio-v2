import React from "react";
import { useNavigate } from "react-router-dom";
import { Folder } from "react-feather";

const folders = [
  { name: "Projects", route: "/projects" },
  { name: "About Me" },
  { name: "Resume" },
  { name: "Contact" },
];

export default function Finder({ darkMode, setDarkMode }) {
  const navigate = useNavigate();

  return (
    <div className="finder-window">
      <div className="finder-toolbar">
        <div className="traffic-lights">
          <span className="red" />
          <span className="yellow" />
          <span className="green" />
        </div>
        <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div className="folder-area">
        {folders.map((folder, idx) => (
          <div
            key={idx}
            className="folder-icon"
            onClick={() => folder.route && navigate(folder.route)}
          >
            <Folder size={36} />
            <span>{folder.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}