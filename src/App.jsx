// src/App.jsx
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        padding: "20px",
      }}
    >
      <h1>My Team Portfolio</h1>

      <ProfileCard
        name="Taksaporn Ung"
        role="Student @ CEDT"
        bio="Computer Engineering student interested in Fullstack development."
      />

      <ProfileCard
        name="John Doe"
        role="Guest Developer"
        bio="I love coding and learning new things."
      />
    </div>
  );
}

export default App;
