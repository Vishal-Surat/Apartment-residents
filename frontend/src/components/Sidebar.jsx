import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, LogOut, Trash2 } from 'lucide-react';

const Sidebar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const navItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { name: 'Orders', icon: <ShoppingCart size={20} />, path: '/orders' },
    ];

    return (
        <div className="glass-card" style={{
            width: '260px',
            height: 'calc(100vh - 40px)',
            margin: '20px',
            display: 'flex',
            flexDirection: 'column',
            padding: '24px'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '48px' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    <Trash2 size={24} color="white" />
                </div>
                <span style={{ fontSize: '18px', fontWeight: '700', color: 'white' }}>ValetAdmin</span>
            </div>

            <div style={{ flex: 1 }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '12px 16px',
                            borderRadius: '10px',
                            color: isActive ? 'white' : 'var(--text-secondary)',
                            background: isActive ? 'rgba(99, 102, 241, 0.1)' : 'transparent',
                            textDecoration: 'none',
                            marginBottom: '8px',
                            transition: 'var(--transition)',
                            border: isActive ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent'
                        })}
                    >
                        {item.icon}
                        <span style={{ fontWeight: '500' }}>{item.name}</span>
                    </NavLink>
                ))}
            </div>

            <button
                onClick={handleLogout}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    color: '#f87171',
                    background: 'transparent',
                    border: '1px solid transparent',
                    width: '100%',
                    textAlign: 'left'
                }}
            >
                <LogOut size={20} />
                <span style={{ fontWeight: '500' }}>Logout</span>
            </button>
        </div>
    );
};

export default Sidebar;
