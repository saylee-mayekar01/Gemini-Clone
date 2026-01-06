import React, { useContext, useState } from "react";
import "./Sidebar.css";
import { assets } from "../assets/assets";
import { Context } from "../../context/context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(Context);

  // Theme
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState("light");

  const toggleTheme = (mode) => {
    setTheme(mode);
    document.body.setAttribute("data-theme", mode);
  };

  const loadPrompt = async (prompt) => {
    setRecentPrompt(prompt);
    await onSent(prompt);
  };

  return (
    <div className="sidebar">
      <div className="top">
        <img
          onClick={() => setExtended((prev) => !prev)}
          className="menu"
          src={assets.menu_icon}
          alt="menu-icon"
        />
        <div onClick={() => newChat()} className="new-chat">
          <img
            src={assets.plus_icon}
            alt="plus-icon"
            width="10px"
            height="25px"
          />
          {extended ? <p>New Chat</p> : null}
        </div>
        {extended ? (
          <div className="recent">
            <p className="recent-title solo">Recent</p>
            {prevPrompts.map((item, index) => {
              return (
                <div onClick={() => loadPrompt(item)} className="recent-entry">
                  <img src={assets.message_icon} alt="" />
                  <p>{item.slice(0, 18)}...</p>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt="" />
          {extended ? <p>Help</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt="" />
          {extended ? <p>Activity</p> : null}
        </div>
        <div
          className="bottom-item recent-entry"
          onClick={() => setShowSettings(!showSettings)}
        >
          <img src={assets.setting_icon} alt="" />
          {extended && <p>Settings</p>}
          {/* {extended ? <p>Settings</p> : null} */}
        </div>
        {showSettings && (
          <div className="settings-popup">
            <p className="popup-title">Theme</p>

            <div
              className={`theme-option ${theme === "light" ? "active" : ""}`}
              onClick={() => toggleTheme("light")}
            >
              🌞 Light
            </div>

            <div
              className={`theme-option ${theme === "dark" ? "active" : ""}`}
              onClick={() => toggleTheme("dark")}
            >
              🌙 Dark
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
