import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { PlusCircle, FileText, CheckCircle, Clock } from 'lucide-react';

const Dashboard = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [user, setUser] = useState(null);

    const [showModal, setShowModal] = useState(false);
    const [newApp, setNewApp] = useState({ title: '', description: '', fundingRequested: '' });

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        setUser(storedUser);
        fetchApplications();
    }, []);

    const handleOpenModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    const handleSubmitApp = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/applications/submit', newApp, {
                headers: { 'x-auth-token': token }
            });
            setNewApp({ title: '', description: '', fundingRequested: '' });
            setShowModal(false);
            fetchApplications();
        } catch (err) {
            console.error('Error submitting application:', err);
        }
    };

    const fetchApplications = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/applications', {
                headers: { 'x-auth-token': token }
            });
            setApplications(res.data);
        } catch (err) {
            console.error('Error fetching applications:', err);
        } finally {
            setLoading(false);
        }
    };

    const statusColors = {
        pending: '#f59e0b',
        under_review: '#6366f1',
        approved: '#10b981',
        rejected: '#ef4444'
    };

    return (
        <div className="dashboard-container" style={{ width: '100%', maxWidth: '1200px', padding: '40px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <div>
                    <h1 style={{ textAlign: 'left', marginBottom: '8px' }}>Applicant Dashboard</h1>
                    <p style={{ color: 'var(--text-muted)' }}>Welcome back, {user?.username}</p>
                </div>
                <button onClick={handleOpenModal} className="btn-primary" style={{ width: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <PlusCircle size={20} />
                    New Application
                </button>
            </header>

            <div className="stats-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Total Applications</span>
                        <FileText size={24} color="var(--primary)" />
                    </div>
                    <h2 style={{ fontSize: '32px', marginTop: '12px' }}>{applications.length}</h2>
                </div>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Approved</span>
                        <CheckCircle size={24} color="#10b981" />
                    </div>
                    <h2 style={{ fontSize: '32px', marginTop: '12px' }}>
                        {applications.filter(a => a.status === 'approved').length}
                    </h2>
                </div>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Pending</span>
                        <Clock size={24} color="#f59e0b" />
                    </div>
                    <h2 style={{ fontSize: '32px', marginTop: '12px' }}>
                        {applications.filter(a => a.status === 'pending').length}
                    </h2>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '32px' }}>
                <h3 style={{ marginBottom: '24px' }}>Recent Applications</h3>
                {loading ? (
                    <p>Loading...</p>
                ) : applications.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '40px' }}>
                        <FileText size={48} style={{ marginBottom: '16px', color: 'var(--text-muted)' }} />
                        <p style={{ color: 'var(--text-muted)' }}>No applications found. Start by creating a new one!</p>
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Project Title</th>
                                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Funding</th>
                                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Status</th>
                                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Submitted</th>
                            </tr>
                        </thead>
                        <tbody>
                            {applications.map((app) => (
                                <tr key={app.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '16px', fontWeight: '500' }}>{app.title}</td>
                                    <td style={{ padding: '16px' }}>${parseFloat(app.funding_requested).toLocaleString()}</td>
                                    <td style={{ padding: '16px' }}>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '100px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            backgroundColor: `${statusColors[app.status]}22`,
                                            color: statusColors[app.status]
                                        }}>
                                            {app.status.replace('_', ' ').toUpperCase()}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px', color: 'var(--text-muted)' }}>
                                        {new Date(app.submitted_at).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 1000,
                    backdropFilter: 'blur(8px)'
                }}>
                    <div className="glass-card" style={{ width: '100%', maxWidth: '500px' }}>
                        <h2 style={{ marginBottom: '24px' }}>New Grant Application</h2>
                        <form onSubmit={handleSubmitApp}>
                            <div className="input-group">
                                <label className="input-label">Project Title</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    value={newApp.title}
                                    onChange={(e) => setNewApp({ ...newApp, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Description</label>
                                <textarea
                                    className="input-field"
                                    style={{ minHeight: '120px', resize: 'vertical' }}
                                    value={newApp.description}
                                    onChange={(e) => setNewApp({ ...newApp, description: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="input-group">
                                <label className="input-label">Funding Requested ($)</label>
                                <input
                                    type="number"
                                    className="input-field"
                                    value={newApp.fundingRequested}
                                    onChange={(e) => setNewApp({ ...newApp, fundingRequested: e.target.value })}
                                    required
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '16px', marginTop: '32px' }}>
                                <button type="button" onClick={handleCloseModal} style={{ flex: 1, backgroundColor: 'transparent', border: '1px solid var(--border)', color: 'white', padding: '12px', borderRadius: '12px' }}>
                                    Cancel
                                </button>
                                <button type="submit" className="btn-primary" style={{ flex: 2, marginTop: 0 }}>
                                    Submit Application
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
