import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { ShoppingBag, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSummary();
    }, []);

    const fetchSummary = async () => {
        try {
            const { data } = await api.get('/orders/summary');
            setSummary(data.data);
        } catch (err) {
            console.error('Failed to fetch summary');
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        { title: 'Total Orders', value: summary?.totalOrders || 0, icon: <ShoppingBag />, color: '#6366f1' },
        { title: 'Pending', value: summary?.pendingOrders || 0, icon: <Clock />, color: '#f59e0b' },
        { title: 'Completed', value: summary?.completedOrders || 0, icon: <CheckCircle />, color: '#10b981' },
        { title: 'Cancelled', value: summary?.cancelledOrders || 0, icon: <XCircle />, color: '#ef4444' },
        { title: "Today's Orders", value: summary?.todayOrdersCount || 0, icon: <TrendingUp />, color: '#8b5cf6' },
    ];

    return (
        <div className="animate-in">
            <header style={{ marginBottom: '40px' }}>
                <h1 style={{ fontSize: '32px', color: 'white' }}>Dashboard</h1>
                <p style={{ color: 'var(--text-secondary)' }}>Welcome back! Here's what's happening today.</p>
            </header>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '24px',
                marginBottom: '40px'
            }}>
                {statCards.map((card, index) => (
                    <div key={index} className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px' }}>
                        <div style={{
                            width: '56px',
                            height: '56px',
                            borderRadius: '14px',
                            background: `${card.color}20`,
                            color: card.color,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {card.icon}
                        </div>
                        <div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', fontWeight: '500' }}>{card.title}</p>
                            <h3 style={{ fontSize: '24px', color: 'white', marginTop: '4px' }}>
                                {loading ? '...' : card.value}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
                <div className="glass-card" style={{ padding: '24px', height: '300px' }}>
                    <h3 style={{ color: 'white', marginBottom: '16px' }}>Service Overview</h3>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '14px', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed var(--glass-border)', borderRadius: '12px' }}>
                        Chart visualization would go here
                    </div>
                </div>
                <div className="glass-card" style={{ padding: '24px' }}>
                    <h3 style={{ color: 'white', marginBottom: '16px' }}>Recent Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[1, 2, 3].map(i => (
                            <div key={i} style={{ display: 'flex', gap: '12px', borderBottom: i < 3 ? '1px solid var(--glass-border)' : 'none', paddingBottom: '12px' }}>
                                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--primary)', marginTop: '6px' }}></div>
                                <div>
                                    <p style={{ color: 'white', fontSize: '14px' }}>New order created by John Doe</p>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>2 hours ago</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
