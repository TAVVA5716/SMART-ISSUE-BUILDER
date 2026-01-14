import { useState, useEffect } from 'react';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import IssueCard from '../components/IssueCard';
import Spinner from '../components/Spinner';

function Dashboard({ user }) {
    const navigate = useNavigate();
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filter States
    const [statusFilter, setStatusFilter] = useState('All');
    const [priorityFilter, setPriorityFilter] = useState('All');

    useEffect(() => {
        const q = query(collection(db, 'issues'), orderBy('createdAt', 'desc'));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const issuesData = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setIssues(issuesData);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    const handleLogout = () => {
        signOut(auth).then(() => {
            navigate('/');
        });
    };

    const filteredIssues = issues.filter(issue => {
        const matchesStatus = statusFilter === 'All' || issue.status === statusFilter;
        const matchesPriority = priorityFilter === 'All' || issue.priority === priorityFilter;
        return matchesStatus && matchesPriority;
    });

    return (
        <div>
            <div className="dashboard-header">
                <div>
                    <h2 style={{ marginBottom: '5px' }}>Dashboard</h2>
                    <span style={{ color: 'var(--text-muted)' }}>Welcome, {user.email}</span>
                </div>
                <button onClick={handleLogout} className="btn-secondary">Log Out</button>
            </div>

            <div className="filters-bar">
                <button onClick={() => navigate('/create-issue')} className="btn-primary" style={{ width: 'auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
                    + Create New Issue
                </button>

                <div style={{ height: '24px', width: '1px', background: '#e2e8f0' }}></div>

                <div className="filter-group">
                    <label>Status:</label>
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                        <option value="All">All Statuses</option>
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                    </select>
                </div>

                <div className="filter-group">
                    <label>Priority:</label>
                    <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
                        <option value="All">All Priorities</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
            </div>

            <div>
                <h3 style={{ marginBottom: '1.5rem' }}>All Issues ({filteredIssues.length})</h3>
                {loading ? (
                    <Spinner />
                ) : filteredIssues.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem', background: 'var(--surface)', borderRadius: '12px', color: 'var(--text-muted)' }}>
                        <p>No issues found matching your filters.</p>
                    </div>
                ) : (
                    <div className="issue-grid">
                        {filteredIssues.map(issue => (
                            <IssueCard key={issue.id} issue={issue} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Dashboard;
