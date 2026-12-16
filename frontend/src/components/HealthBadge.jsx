import { useEffect, useState } from "react";

// The pattern every page follows: take the api as a prop, load in an effect,
// show a clear state for loading, success and failure.
export default function HealthBadge({ api }) {
  const [state, setState] = useState("checking");

  useEffect(() => {
    api.health().then(() => setState("ok")).catch(() => setState("down"));
  }, [api]);

  const text = { checking: "Checking the API", ok: "API connected", down: "API not reachable" }[state];
  return <span className={`badge ${state}`} role="status">{text}</span>;
}
