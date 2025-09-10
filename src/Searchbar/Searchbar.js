import React, { useState, useRef, useEffect } from "react";
import "./Searchbar.css";
import { IoSettingsOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { FaLink } from "react-icons/fa6";
import { ImNewTab } from "react-icons/im";
import { MdOutlinePeopleAlt } from "react-icons/md";
import { FiPaperclip } from "react-icons/fi";
import { FaFolder,FaFileAlt ,FaVideo ,FaListAlt } from "react-icons/fa";
import { IoChatbubbleSharp } from "react-icons/io5";
import people1 from '../assest/man.jpg'
import people2 from '../assest/mm.jpg'
import people3 from '../assest/boy.jpg'


export default function Searchbar() {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastPosition, setToastPosition] = useState({ top: 0, left: 0 });

  const [filters, setFilters] = useState({
    files: true,
    people: true,
    chats: true,
    lists: true,
  });

  const dropdownRef = useRef(null);

  const results = [
    { id: 1, type: "person", name: "Randall Johnsson", status: "Active now", img: people1 },
    { id: 2, type: "folder", name: "Random Michal Folder", files: "12 Files", details: "in Photos • Edited 12m ago", icon: <FaFolder /> },
    { id: 3, type: "file", name: "crative_file_frandkies.jpg", details: "in Photos/Assets • Edited 12m ago", icon: <FaFileAlt /> },
    { id: 4, type: "person", name: "Kristinge Karand", status: "Active 2d ago", img: people2 },
    { id: 5, type: "video", name: "files_krande_michelle.avi", details: "in Videos • Added 12m ago", icon: <FaVideo /> },
    { id: 6, type: "chat", name: "Project discussion with team", details: "Last message 2h ago", icon: <IoChatbubbleSharp /> },
    { id: 7, type: "list", name: "Todo: UI Improvements", details: "3 items • Updated 1d ago", icon: <FaListAlt /> },
    { id: 8, type: "person", name: "Kristinge Karand", status: "Active 1d ago", img: people3 },
    { id: 9, type: "person", name: "siddhart Karand", status: "Active 3d ago", img: people1 },
  ];


  const highlightText = (text, highlight) => {
    if (!highlight) return text;
    const regex = new RegExp(`(${highlight})`, "gi");
    return text.split(regex).map((part, i) =>
      regex.test(part) ? <mark key={i}>{part}</mark> : part
    );
  };


  const filteredResults =
    query.trim() === ""
      ? []
      : results.filter((item) => {
          if (item.type === "file" && !filters.files) return false;
          if (item.type === "person" && !filters.people) return false;
          if (item.type === "chat" && !filters.chats) return false;
          if (item.type === "list" && !filters.lists) return false;
          return item.name.toLowerCase().includes(query.toLowerCase());
        });


  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropdown]);


  const handleCopy = (text, e) => {
    navigator.clipboard.writeText(text);
    const rect = e.currentTarget.getBoundingClientRect();
    setToastPosition({ top: rect.top - 30, left: rect.left + rect.width / 2 });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="search-container" style={{ position: "relative" }}>
      {/* Search bar */}
      <div className="search-header">
        <div className="search-wrapper">
          <CiSearch className="search-icon" />
          <input
            type="text"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search..."
          />
          <span
            className={`inside-text ${query ? "clear-btn" : "quick-access"}`}
            onClick={() => query && setQuery("")}
          >
            {query ? "Clear" : "Quick Access"}
          </span>
        </div>
      </div>

   
      {query && (
        <>
          {/* Tabs */}
          <div className="tabs">
            <button className="tab active">
              All <span className="tab-count">{filteredResults.length}</span>
            </button>

            {filters.files && (
              <button className="tab">
                <FiPaperclip className="tab-icon" />
                Files{" "}
                <span className="tab-count">
                  {filteredResults.filter(
                    (item) =>
                      item.type === "file" || item.type === "folder" || item.type === "video"
                  ).length}
                </span>
              </button>
            )}

            {filters.people && (
              <button className="tab">
                <MdOutlinePeopleAlt className="tab-icon" />
                People{" "}
                <span className="tab-count">
                  {filteredResults.filter((item) => item.type === "person").length}
                </span>
              </button>
            )}

            {filters.chats && (
              <button className="tab">
                Chats{" "}
                <span className="tab-count">
                  {filteredResults.filter((item) => item.type === "chat").length}
                </span>
              </button>
            )}

            {filters.lists && (
              <button className="tab">
                Lists{" "}
                <span className="tab-count">
                  {filteredResults.filter((item) => item.type === "list").length}
                </span>
              </button>
            )}

        
            <div className="settings-wrapper" ref={dropdownRef}>
              <button
                className="settings"
                onClick={() => setShowDropdown((prev) => !prev)}
              >
                <IoSettingsOutline />
              </button>

              {showDropdown && (
                <div className="dropdown">
                  {["Files", "People", "Chats", "Lists"].map((label) => (
                    <div className="dropdown-item" key={label}>
                      <span>{label}</span>
                      <label className="switch">
                        <input
                          type="checkbox"
                          checked={filters[label.toLowerCase()]}
                          onChange={() =>
                            setFilters({
                              ...filters,
                              [label.toLowerCase()]: !filters[label.toLowerCase()],
                            })
                          }
                        />
                        <span className="slider"></span>
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

       
          <ul className="results">
            {filteredResults.length > 0 ? (
              filteredResults.map((item) => (
                <li key={item.id} className="result-item">
                  <div className="icon">
                    {item.type === "person" ? (
                      <img src={item.img} alt={item.name} className="person-img" />
                    ) : (
                      item.icon
                    )}
                  </div>
                  <div className="details">
                    <div className="title">
                      {highlightText(item.name, query)}
                      {item.files && <span className="files">{item.files}</span>}
                    </div>
                    {item.status && <p className="status">{item.status}</p>}
                    {item.details && <p className="sub">{item.details}</p>}
                  </div>
                  <div className="actions">
                    {(item.type === "file" ||
                      item.type === "folder" ||
                      item.type === "video") && (
                      <>
                        <button
                          className="action-btn"
                          onClick={(e) => handleCopy(item.name, e)}
                          title="Copy Link"
                        >
                          <FaLink />
                        </button>
                        <button
                          className="action-btn"
                          onClick={() =>
                            window.open("https://example.com/" + item.name, "_blank")
                          }
                          title="Open in new tab"
                        >
                          <ImNewTab />
                        </button>
                      </>
                    )}
                  </div>
                </li>
              ))
            ) : (
              <li className="no-results">No results found</li>
            )}
          </ul>
        </>
      )}

   
      {showToast && (
        <div
          className="toast"
          style={{
            position: "absolute",
            top: toastPosition.top,
            marginTop:"10px",
        marginLeft:"400px",
            transform: "translateX(-50%)",
            zIndex: 1000,
            padding: "5px 10px",
            borderRadius: "4px",
            fontSize: "15px",
           
            color: "black",
            pointerEvents: "none",
          }}
        >
          Link copied!
        </div>
      )}
    </div>
  );
}
