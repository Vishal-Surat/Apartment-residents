import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Plus, Search, Filter, MoreVertical, Check, X, Clock, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ currentPage: 1, totalPages: 1 });
    const [showModal, setShowModal] = useState(false);
    const [statusFilter, setStatusFilter] = useState('');

    // New Order Form State
    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        serviceDate: '',
        remarks: ''
    });

    useEffect(() => {
        fetchOrders(pagination.currentPage, statusFilter);
    }, [pagination.currentPage, statusFilter]);

    const fetchOrders = async (page, status) => {
        setLoading(true);
        try {
            const { data } = await api.get(`/orders?page=${page}&status=${status}`);
            setOrders(data.data);
            setPagination(data.pagination);
        } catch (err) {
            console.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateOrder = async (e) => {
        e.preventDefault();
        try {
            await api.post('/orders', formData);
            setShowModal(false);
            setFormData({ customerName: '', customerEmail: '', customerPhone: '', serviceDate: '', remarks: '' });
            fetchOrders(1, statusFilter);
        } catch (err) {
            alert('Failed to create order');
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await api.patch(`/orders/${id}`, { status });
            fetchOrders(pagination.currentPage, statusFilter);
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending': return '#f59e0b';
            case 'Completed': return '#10b981';
            case 'Cancelled': return '#ef4444';
            default: return 'var(--text-secondary)';
        }
    };

    return (
        <div className="animate-in">
            <header style={{ marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                    <h1 style={{ fontSize: '32px', color: 'white' }}>Orders</h1>
                    <p style={{ color: 'var(--text-secondary)' }}>Manage your valet trash service requests.</p>
                </div>
                <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }} onClick={() => setShowModal(true)}>
                    <Plus size={20} /> New Order
                </button>
            </header>

            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ padding: '20px', borderBottom: '1px solid var(--glass-border)', display: 'flex', gap: '16px' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                        <input type="text" placeholder="Search orders..." style={{ paddingLeft: '40px', background: 'transparent' }} />
                    </div>
                    <select
                        style={{ width: 'auto', background: 'transparent' }}
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value="Pending">Pending</option>
                        <option value="Completed">Completed</option>
                        <option value="Cancelled">Cancelled</option>
                    </select>
                </div>

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600', fontSize: '14px' }}>ORDER ID</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600', fontSize: '14px' }}>CUSTOMER</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600', fontSize: '14px' }}>DATE</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600', fontSize: '14px' }}>STATUS</th>
                                <th style={{ padding: '16px 24px', color: 'var(--text-secondary)', fontWeight: '600', fontSize: '14px' }}>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="5" style={{ padding: '40px', textAlign: 'center' }}>
                                        <Loader2 className="animate-spin" size={32} color="var(--primary)" />
                                    </td>
                                </tr>
                            ) : orders.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>No orders found</td>
                                </tr>
                            ) : orders.map((order) => (
                                <tr key={order.id} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'var(--transition)' }}>
                                    <td style={{ padding: '16px 24px', color: 'white', fontWeight: '500' }}>#{order.id}</td>
                                    <td style={{ padding: '16px 24px' }}>
                                        <div style={{ color: 'white', fontWeight: '500' }}>{order.customerName}</div>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{order.customerEmail}</div>
                                    </td>
                                    <td style={{ padding: '16px 24px', color: 'white' }}>{order.serviceDate}</td>
                                    <td style={{ padding: '16px 24px' }}>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            background: `${getStatusColor(order.status)}20`,
                                            color: getStatusColor(order.status),
                                            border: `1px solid ${getStatusColor(order.status)}40`
                                        }}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px 24px' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            {order.status === 'Pending' && (
                                                <>
                                                    <button onClick={() => updateStatus(order.id, 'Completed')} style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '6px' }} title="Complete">
                                                        <Check size={16} />
                                                    </button>
                                                    <button onClick={() => updateStatus(order.id, 'Cancelled')} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', padding: '6px' }} title="Cancel">
                                                        <X size={16} />
                                                    </button>
                                                </>
                                            )}
                                            <button style={{ background: 'var(--surface-light)', color: 'white', padding: '6px' }}>
                                                <MoreVertical size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                        Page {pagination.currentPage} of {pagination.totalPages}
                    </p>
                    <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                            className="btn-outline"
                            disabled={pagination.currentPage === 1}
                            onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage - 1 }))}
                            style={{ padding: '6px 12px' }}
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            className="btn-outline"
                            disabled={pagination.currentPage === pagination.totalPages}
                            onClick={() => setPagination(prev => ({ ...prev, currentPage: prev.currentPage + 1 }))}
                            style={{ padding: '6px 12px' }}
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Create Order Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                    background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
                }}>
                    <div className="glass-card animate-in" style={{ width: '100%', maxWidth: '500px', padding: '32px' }}>
                        <h2 style={{ color: 'white', marginBottom: '8px' }}>Create New Order</h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '14px' }}>Fill in the customer details below.</p>

                        <form onSubmit={handleCreateOrder}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Customer Name</label>
                                    <input type="text" required value={formData.customerName} onChange={e => setFormData({ ...formData, customerName: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Customer Email</label>
                                    <input type="email" required value={formData.customerEmail} onChange={e => setFormData({ ...formData, customerEmail: e.target.value })} />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Phone</label>
                                    <input type="text" required value={formData.customerPhone} onChange={e => setFormData({ ...formData, customerPhone: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Service Date</label>
                                    <input type="date" required value={formData.serviceDate} onChange={e => setFormData({ ...formData, serviceDate: e.target.value })} />
                                </div>
                            </div>
                            <div style={{ marginBottom: '24px' }}>
                                <label style={{ display: 'block', fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '4px' }}>Remarks</label>
                                <textarea rows="3" value={formData.remarks} onChange={e => setFormData({ ...formData, remarks: e.target.value })} />
                            </div>

                            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                                <button type="button" className="btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" className="btn-primary">Create Order</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Orders;
