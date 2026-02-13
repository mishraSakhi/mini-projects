import React from "react";
import ProfileCard from "./components/ProfileCard";
import "./App.css";

function App() {
  // ✅ Data Array
  const profiles = [
    {
      id: 1,
      name: "Sakshi Sharma",
      role: "Frontend Developer",
      description: "Passionate about building modern UI using React."
    },
    {
      id: 2,
      name: "Rahul Verma",
      role: "UI/UX Designer",
      description: "Focused on user-centered and clean designs."
    },
    {
      id: 3,
      name: "Ananya Singh",
      role: "Backend Developer",
      description: "Specializes in APIs and scalable applications."
    }
  ];

  return (
    <div className="app">
      <h1>Profile Cards</h1>

      <div className="card-container">
        {/* ✅ Render multiple cards using map() */}
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}   // ✅ Proper key usage
            name={profile.name}
            role={profile.role}
            description={profile.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
