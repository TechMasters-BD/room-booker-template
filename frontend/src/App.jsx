import { useMemo, useState } from "react";
import { makeApi } from "./api.js";
import HealthBadge from "./components/HealthBadge.jsx";

export default function App() {
  const [user, setUser] = useState("ana");
  const api = useMemo(() => makeApi(user), [user]);

  return (
    <div className="app">
      <header>
        <h1>Room Booker</h1>
        <HealthBadge api={api} />
        <label className="user">
          You are
          <input value={user} onChange={(e) => setUser(e.target.value)} aria-label="Your name" />
        </label>
      </header>
      <main>
        <p className="empty">Nothing here yet. The walking skeleton adds the first page.</p>
      </main>
    </div>
  );
}
