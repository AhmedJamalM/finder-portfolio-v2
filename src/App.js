import React, { useState, useEffect } from "react";
import { Folder, ArrowLeft } from "react-feather";
import "./App.css";

const projects = [
  { name: "Film", media: "film.jpg" },
  { name: "Video", media: "video.jpg" },
  { name: "Sculpture", media: "sculpture.jpg" },
  { name: "Virtual Reality", media: "vr.jpg" },
  { name: "Music", media: "music.jpg" },
  { name: "Animation", media: "animation.jpg" },
  { name: "Projection", media: "projection.jpg" },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    return saved === "true";
  });

  const [currentPage, setCurrentPage] = useState("home");
  const [selectedFolder, setSelectedFolder] = useState(null);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  const handleFolderClick = (folderName) => {
    setSelectedFolder(folderName);
    setCurrentPage("projectDetail");
  };

  const renderHome = () => (
    <div className="folder-area">
      <div className="folder-icon" onClick={() => setCurrentPage("projects")}> 
        <Folder size={40} />
        <span>Projects</span>
      </div>
      <div className="folder-icon">
        <Folder size={40} />
        <span>About Me</span>
      </div>
      <div className="folder-icon">
        <Folder size={40} />
        <span>Resume</span>
      </div>
      <div className="folder-icon">
        <Folder size={40} />
        <span>Contact</span>
      </div>
    </div>
  );

  const renderProjects = () => (
    <>
      <div className="back-bar" onClick={() => setCurrentPage("home")}> 
        <ArrowLeft size={18} /> <span>Back</span>
      </div>
      <div className="folder-area">
        {projects.map((folder, idx) => (
          <div
            key={idx}
            className="folder-icon"
            onClick={() => handleFolderClick(folder.name)}
            onMouseEnter={(e) => {
              const preview = document.getElementById("preview");
              preview.src = folder.media;
              preview.style.display = "block";
            }}
            onMouseLeave={() => {
              const preview = document.getElementById("preview");
              preview.style.display = "none";
            }}
          >
            <Folder size={40} />
            <span>{folder.name}</span>
          </div>
        ))}
      </div>
      <img id="preview" className="hover-preview" alt="Preview" />
    </>
  );

  const renderProjectDetail = () => (
    <>
      <div className="back-bar" onClick={() => setCurrentPage("projects")}> 
        <ArrowLeft size={18} /> <span>Back</span>
      </div>
      <div className="project-detail">
        <h2>{selectedFolder}</h2>
        <p>Content for {selectedFolder} goes here.</p>
      </div>
    </>
  );

  return (
    <div className="app">
      <div className="finder-window">
        <div className="finder-toolbar">
          <div className="traffic-lights">
            <span className="red" />
            <span className="yellow" />
            <span className="green" />
          </div>
          <button
            className="dark-toggle"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {currentPage === "home" && renderHome()}
        {currentPage === "projects" && renderProjects()}
        {currentPage === "projectDetail" && renderProjectDetail()}
      </div>
    </div>
  );
}