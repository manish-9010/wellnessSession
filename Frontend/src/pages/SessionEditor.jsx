import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/api';

function SessionEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');
  const [jsonUrl, setJsonUrl] = useState('');
  const [timeoutId, setTimeoutId] = useState(null);

  // Load session if editing
  useEffect(() => {
    if (id) {
      API.get(`/sessions/my-sessions/${id}`).then((res) => {
        setTitle(res.data.title);
        setTags(res.data.tags.join(','));
        setJsonUrl(res.data.json_file_url);
      });
    }
  }, [id]);

  // Auto-save after 5 seconds of inactivity
  useEffect(() => {
    if (title || tags || jsonUrl) {
      if (timeoutId) clearTimeout(timeoutId);
      const id = setTimeout(() => saveDraft(), 5000);
      setTimeoutId(id);
    }
    return () => clearTimeout(timeoutId);
  }, [title, tags, jsonUrl]);

  const saveDraft = async () => {
    const data = {
      id,
      title,
      tags: tags.split(',').map(tag => tag.trim()),
      json_file_url: jsonUrl
    };
    const res = await API.post('/sessions/my-sessions/save-draft', data);
    if (!id) navigate(`/edit/${res.data._id}`);
  };

  const publish = async () => {
    await saveDraft(); // Save before publishing
    await API.post('/sessions/my-sessions/publish', { id });
    navigate('/my-sessions');
  };

  return (
    <div>
      <h2>Session Editor</h2>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
      <input value={tags} onChange={e => setTags(e.target.value)} placeholder="Tags (comma separated)" />
      <input value={jsonUrl} onChange={e => setJsonUrl(e.target.value)} placeholder="JSON file URL" />
      <br />
      <button onClick={saveDraft}>💾 Save Draft</button>
      <button onClick={publish}>📤 Publish</button>
    </div>
  );
}

export default SessionEditor;