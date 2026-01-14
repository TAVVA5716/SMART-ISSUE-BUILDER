import React, { useState } from 'react';
import { db } from '../firebase';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';

function IssueCard({ issue }) {
    const [updating, setUpdating] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Local state for edit form
    const [title, setTitle] = useState(issue.title);
    const [description, setDescription] = useState(issue.description);
    const [priority, setPriority] = useState(issue.priority);

    const priorityColor = {
        High: '#EF4444',
        Medium: '#F59E0B',
        Low: '#10B981'
    };

    const statusStyles = {
        Open: { bg: '#DBEAFE', color: '#1E40AF' },
        'In Progress': { bg: '#F3E8FF', color: '#6B21A8' },
        Done: { bg: '#F1F5F9', color: '#475569' }
    };

    const currentStatusStyle = statusStyles[issue.status] || { bg: '#eee', color: '#333' };

    const handleDelete = async (e) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to permanently delete this issue?')) {
            setUpdating(true);
            try {
                await deleteDoc(doc(db, 'issues', issue.id));
            } catch (error) {
                console.error("Error deleting:", error);
                alert("Failed to delete issue: " + error.message);
                setUpdating(false);
            }
        }
    };

    const handleUpdate = async () => {
        setUpdating(true);
        try {
            await updateDoc(doc(db, 'issues', issue.id), {
                title: title,
                description: description,
                priority: priority
            });
            setIsEditing(false);
        } catch (error) {
            console.error("Update ERROR:", error);
            alert("Update Error: " + error.message);
        } finally {
            setUpdating(false);
        }
    };

    const handleStatusChange = async (newStatus) => {
        if (issue.status === 'Open' && newStatus === 'Done') {
            alert("Action blocked: You must move the issue to 'In Progress' before marking it as 'Done'.");
            return;
        }

        setUpdating(true);
        try {
            await updateDoc(doc(db, 'issues', issue.id), { status: newStatus });
        } catch (error) {
            console.error("Status Update ERROR:", error);
            alert("Status Update Error");
        } finally {
            setUpdating(false);
        }
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setTitle(issue.title);
        setDescription(issue.description);
        setPriority(issue.priority);
    };

    if (isEditing) {
        return (
            <div className="issue-card" style={{ borderColor: 'var(--primary)', boxShadow: 'var(--shadow-md)', opacity: updating ? 0.7 : 1 }}>
                <div style={{ marginBottom: '10px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '4px' }}>Title</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '4px' }}>Description</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="3"
                        style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                </div>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 'bold', marginBottom: '4px' }}>Priority</label>
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={handleUpdate} disabled={updating} style={{ backgroundColor: 'var(--success)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
                        {updating ? 'Saving...' : 'Save'}
                    </button>
                    <button onClick={handleCancelEdit} style={{ background: '#e2e8f0', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}>
                        Cancel
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="issue-card" style={{ opacity: updating ? 0.5 : 1, pointerEvents: updating ? 'none' : 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0, fontSize: '1.2rem', lineHeight: '1.4' }}>{issue.title}</h3>

                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    {/* Status Dropdown */}
                    <select
                        value={issue.status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        disabled={updating}
                        className="status-badge"
                        style={{
                            backgroundColor: currentStatusStyle.bg,
                            color: currentStatusStyle.color,
                            border: 'none',
                            cursor: 'pointer',
                            paddingRight: '1rem',
                            textAlign: 'center'
                        }}
                    >
                        <option value="Open">Open</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Done">Done</option>
                    </select>

                    {/* Action Buttons */}
                    <button
                        onClick={() => setIsEditing(true)}
                        title="Edit"
                        style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', opacity: 0.7 }}
                    >
                        ✏️
                    </button>

                    {/* Delete Button */}
                    <button
                        onClick={(e) => handleDelete(e)}
                        title="Delete"
                        className="delete-button-trigger"
                        style={{
                            background: '#fff0f0',
                            border: '1px solid #ffcccc',
                            borderRadius: '4px',
                            fontSize: '1.2rem',
                            cursor: 'pointer',
                            padding: '4px 10px',
                            color: '#e74c3c'
                        }}
                    >
                        🗑️
                    </button>
                </div>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '1.5rem', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{issue.description}</p>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}>
                    <span style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        backgroundColor: priorityColor[issue.priority]
                    }}></span>
                    <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>{issue.priority}</span>
                </div>

                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {issue.assignedTo ? `👤 ${issue.assignedTo}` : 'Unassigned'}
                </div>
            </div>
        </div>
    );
}

export default IssueCard;
