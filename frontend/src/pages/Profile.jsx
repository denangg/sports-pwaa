import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Profile() {
const [user, setUser] = useState(null);
const api = import.meta.env.VITE_API_URL || "[http://localhost:4000](http://localhost:4000)";

useEffect(() => {
const token = localStorage.getItem("token");
if (!token) return;


// Decode token to get the user ID (optional, mainly for debug)
let userId = null;
try {
  const payload = JSON.parse(atob(token.split(".")[1]));
  userId = payload.id;
} catch (err) {
  console.error("Invalid token");
  return;
}

// Fetch user details from the backend
axios
  .get(api + "/api/me", {
    headers: { Authorization: "Bearer " + token },
  })
  .then((res) => setUser(res.data))
  .catch(() => setUser(null));


}, []);

return ( <div style={styles.container}> <h2 style={styles.header}>Profile</h2>


  {user ? (
    <div style={styles.card}>
      <div style={styles.row}>
        <strong>ID:</strong>
        <span style={styles.value}>{user._id}</span>
      </div>

      <div style={styles.row}>
        <strong>Username:</strong>
        <span style={styles.value}>{user.username}</span>
      </div>

      {user.createdAt && (
        <div style={styles.row}>
          <strong>Joined:</strong>
          <span style={styles.value}>{new Date(user.createdAt).toLocaleDateString()}</span>
        </div>
      )}

      <div style={styles.row}>
        <strong>Login Method:</strong>
        <span style={styles.value}>{user.googleId ? "Google" : "Standard"}</span>
      </div>
    </div>
  ) : (
    <div style={styles.loginPrompt}>Please login to view your profile.</div>
  )}
</div>


);
}

const styles = {
container: {
maxWidth: "500px",
margin: "50px auto",
padding: "20px",
fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
},
header: {
textAlign: "center",
fontSize: "2rem",
fontWeight: "bold",
color: "#1565c0",
marginBottom: "25px",
textShadow: "1px 1px 2px #aaa",
},
card: {
padding: "20px",
borderRadius: "15px",
background: "#e3f2fd",
boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
},
row: {
marginBottom: "15px",
fontSize: "1.1rem",
},
value: {
marginLeft: "10px",
fontWeight: "500",
color: "#0d47a1",
},
loginPrompt: {
textAlign: "center",
fontStyle: "italic",
color: "#555",
},
};
