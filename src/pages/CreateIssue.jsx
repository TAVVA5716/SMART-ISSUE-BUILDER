import { useState } from 'react';
import { db, auth } from '../firebase';
import { collection, addDoc, serverTimestamp, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { checkForSimilarIssues } from '../utils/similarityCheck';

function CreateIssue() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [assignee, setAssignee] = useState('');
    const [loading, setLoading] = useState(false);
    const [similarIssue, setSimilarIssue] = useState(null);
    const [confirmed, setConfirmed] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!confirmed) {
            setLoading(true);
            try {
                // OPTIMIZATION: Only check the last 50 recent issues to speed up performance
                const q = query(collection(db, "issues"), orderBy('createdAt', 'desc'), limit(50));
                const querySnapshot = await getDocs(q);
                const existingIssues = querySnapshot.docs.map(doc => doc.data());

                const found = checkForSimilarIssues(title, existingIssues);

                if (found) {
                    setSimilarIssue(found);
                    setLoading(false);
                    return;
                }
            } catch (err) {
                console.warn("Similarity check failed, proceeding anyway:", err);
            }
        }

        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await addDoc(collection(db, 'issues'), {
                title, description, priority, status: 'Open', assignedTo: assignee,
                createdBy: auth.currentUser.email, createdAt: serverTimestamp(),
            });

            // Instant Redirect
            setMessage({ type: 'success', text: 'Issue created!' });
            navigate('/dashboard');
        } catch (error) {
            console.error("Error adding document: ", error);
            setMessage({ type: 'error', text: 'Failed to create issue: ' + error.message });
            setLoading(false);
        }
    };

    const handleConfirmAnyway = () => {
        setConfirmed(true);
        setSimilarIssue(null);
        // We can't easily re-trigger the event, so we just call a helper or sets state to trigger effect
        // But simpler: just set confirmed=true and let user click again? 
        // Better UX: Call a separate save function.
        saveIssueExplicitly();
    };

    // Helper to bypass the check
    const saveIssueExplicitly = async () => {
        setLoading(true);
        setMessage({ type: '', text: '' });
        try {
            await addDoc(collection(db, 'issues'), {
                title, description, priority, status: 'Open', assignedTo: assignee,
                createdBy: auth.currentUser.email, createdAt: serverTimestamp(),
            });
            setMessage({ type: 'success', text: 'Issue created!' });
            navigate('/dashboard');
        } catch (error) {
            console.error("Error adding document: ", error);
            setMessage({ type: 'error', text: 'Failed: ' + error.message });
            setLoading(false);
        }
    };

    return (
        <div className="auth-container" style={{ maxWidth: '600px' }}>
            <h2 style={{ marginBottom: '1.5rem', textAlign: 'left' }}>Create New Issue</h2>

            {/* WARNING MODAL / MESSAGE */}
            {similarIssue && (
                <div style={{ backgroundColor: '#fff3cd', color: '#856404', padding: '15px', marginBottom: '20px', border: '1px solid #ffeeba', borderRadius: '8px', textAlign: 'left' }}>
                    <h3 style={{ marginTop: 0 }}>⚠️ Similar Issue Found</h3>
                    <p>Title: <strong>"{similarIssue.title}"</strong></p>
                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                        <button type="button" onClick={handleConfirmAnyway} className="btn-primary" style={{ backgroundColor: '#dc3545' }}>Create Anyway</button>
                        <button type="button" onClick={() => setSimilarIssue(null)} className="btn-secondary">Cancel</button>
                    </div>
                </div>
            )}

            {/* API Success/Error Message */}
            {message.text && (
                <div style={{
                    padding: '10px',
                    marginBottom: '10px',
                    borderRadius: '4px',
                    backgroundColor: message.type === 'success' ? '#dcfce7' : '#fee2e2',
                    color: message.type === 'success' ? '#166534' : '#991b1b',
                    textAlign: 'left'
                }}>
                    {message.text}
                </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form" style={{ opacity: similarIssue ? 0.5 : 1, pointerEvents: similarIssue ? 'none' : 'auto' }}>

                <div className="auth-input-group">
                    <label>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        placeholder="e.g., Login button not working"
                    />
                </div>

                <div className="auth-input-group">
                    <label>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        placeholder="Describe the issue..."
                        rows="4"
                    />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div className="auth-input-group">
                        <label>Priority</label>
                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    <div className="auth-input-group">
                        <label>Assigned To</label>
                        <input
                            type="text"
                            value={assignee}
                            onChange={(e) => setAssignee(e.target.value)}
                            placeholder="Name (optional)"
                        />
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: '1rem' }}>
                    <button type="submit" disabled={loading} className="btn-primary">
                        {loading ? 'Processing...' : 'Create Issue'}
                    </button>
                    <button type="button" onClick={() => navigate('/dashboard')} className="btn-secondary" style={{ width: 'auto' }}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default CreateIssue;
