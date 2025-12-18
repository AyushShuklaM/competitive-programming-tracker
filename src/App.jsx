import { useState } from "react";

function App() {
  const [handle, setHandle] = useState("");
  const [rating, setRating] = useState(null);

  const fetchRating = async () => {
    const res = await fetch(
      `https://codeforces.com/api/user.info?handles=${handle}`
    );
    const data = await res.json();
    setRating(data.result[0].rating);
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>CP Tracker</h2>
      <input
        placeholder="Codeforces handle"
        value={handle}
        onChange={(e) => setHandle(e.target.value)}
      />
      <button onClick={fetchRating}>Fetch</button>
      {rating && <p>Rating: {rating}</p>}
    </div>
  );
}

exp
