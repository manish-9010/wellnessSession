import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../api/api';

function MySessions() {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    API.get('/sessions/my-sessions').then(res => setSessions(res.data));
  }, []);

  return (
    <div>
      <h2>My Sessions</h2>
      <Link to="/edit">+ Create New Session</Link>
      <ul>
        {sessions.map((s) => (
          <li key={s._id}>
            <strong>{s.title}</strong> [{s.status}]
            <Link to={`/edit/${s._id}`} style={{ marginLeft: '10px' }}>
              ✏️ Edit
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MySessions;