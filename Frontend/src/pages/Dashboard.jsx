import { useEffect, useState } from 'react';
import API from '../api/api';

function Dashboard() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    API.get('/sessions').then(res => setSessions(res.data));
  }, []);

  return (
    <div>
      <h2>Public Wellness Sessions</h2>
      <ul>
        {sessions.map((s) => (
          <li key={s._id}>
            <strong>{s.title}</strong> - {s.tags.join(', ')}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard