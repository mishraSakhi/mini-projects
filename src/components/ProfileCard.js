import React, { useState } from "react";
import "./ProfileCard.css";

function ProfileCard({ name, role, description }) {
  // ✅ useState to toggle follow/unfollow
  const [isFollowing, setIsFollowing] = useState(false);

  const toggleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  return (
    <div className="card">
      {/* ✅ Data received using props */}
      <h2>{name}</h2>
      <h4>{role}</h4>
      <p>{description}</p>

      {/* ✅ Conditional Rendering for button text */}
      <button
        onClick={toggleFollow}
        className={isFollowing ? "unfollow-btn" : "follow-btn"}
      >
        {isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default ProfileCard;
