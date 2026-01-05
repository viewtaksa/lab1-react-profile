// src/App.jsx
import { useState,useEffect } from "react";
import ProfileCard from "./components/ProfileCard";

function App() {
  const [githubData, setGithubData] = useState(null);
  const username = "viewtaksa";

  useEffect(()=>{
    fetch('https://api.github.com/users/${username}')
    .then(res => res.json())
    .then(data => {
      setGithubData(data);
    })
    .catch(err => console.error(err));
  },[]);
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
      <h1>My First React App</h1>

      {githubData ? (
        <ProfileCard
        name={githubData.name || githubData.login}
        role="GitHub User"
        bio={githubData.bio ||"No bio available"}
        />
      ):(
        <p> Loading data from Github...</p>
      )}
    </div>
  );
}

export default App;
