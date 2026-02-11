import { useState } from "react";
import { deleteActivity } from "../api/activities";
import { useAuth } from "../auth/AuthContext";

export default function ActivityListItem({ activity, syncActivities }) {
  const { token } = useAuth();
  const [error, setError] = useState(null);

  const tryDeleteActivity = async (token, id) => {
    setError(null);

    try {
      await deleteActivity(token, id);
      syncActivities();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <li key={activity.id}>
      <span>
        {activity.name}{" "}
        <button
          onClick={() => {
            tryDeleteActivity(token, activity.id);
          }}
        >
          Delete
        </button>
        {error && <p role="alert">{error}</p>}
      </span>
    </li>
  );
}
