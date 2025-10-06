'use client';

import React, { useState, useEffect } from 'react';
import { Input, Button, Form, Card, Typography, message, Spin } from 'antd';
import { LockOutlined, UserOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons';
import AdminDashboard from '@/components/AdminDashboard';

const { Title, Text } = Typography;

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    // Check if user is already authenticated
    const authStatus = localStorage.getItem('admin_authenticated');
    const authTime = localStorage.getItem('admin_auth_time');
    
    if (authStatus === 'true' && authTime) {
      const now = Date.now();
      const authTimestamp = parseInt(authTime);
      // Session expires after 24 hours
      if (now - authTimestamp < 24 * 60 * 60 * 1000) {
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem('admin_authenticated');
        localStorage.removeItem('admin_auth_time');
      }
    }
    setCheckingAuth(false);
  }, []);

  const onFinish = async (values: { pin: string }) => {
    setLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const currentPin = localStorage.getItem('admin_pin') || '2222';
    if (values.pin === currentPin) {
      setIsAuthenticated(true);
      localStorage.setItem('admin_authenticated', 'true');
      localStorage.setItem('admin_auth_time', Date.now().toString());
      message.success('Successfully logged in!');
    } else {
      message.error('Invalid PIN. Please try again.');
    }
    
    setLoading(false);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_authenticated');
    localStorage.removeItem('admin_auth_time');
    message.success('Successfully logged out!');
  };

  if (checkingAuth) {
    return (
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center' 
      }}>
        <Spin size="large" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#051229',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '20px'
    }}>
      <Card
        style={{
          width: 400,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          borderRadius: '16px',
          border: 'none',
          backgroundColor: 'white'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{
            width: 64,
            height: 64,
            background: '#051229',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 16px auto'
          }}>
            <LockOutlined style={{ fontSize: 28, color: 'white' }} />
          </div>
          <Title level={2} style={{ marginBottom: 8, color: '#051229' }}>ICQC Admin</Title>
          <Text type="secondary">Enter your PIN to access admin panel</Text>
        </div>

        <Form
          name="admin_login"
          onFinish={onFinish}
          autoComplete="off"
          size="large"
        >
          <Form.Item
            name="pin"
            rules={[
              { required: true, message: 'Please input your PIN!' },
              { len: 4, message: 'PIN must be exactly 4 digits!' },
              { pattern: /^\d+$/, message: 'PIN must contain only numbers!' }
            ]}
          >
            <Input.Password
              prefix={<UserOutlined style={{ color: '#bfbfbf' }} />}
              placeholder="Enter 4-digit PIN"
              iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
              maxLength={4}
              style={{ borderRadius: '8px' }}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0 }}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              style={{
                height: 48,
                borderRadius: '8px',
                fontSize: '16px',
                fontWeight: 600,
                backgroundColor: '#051229',
                borderColor: '#051229'
              }}
            >
              {loading ? 'Verifying...' : 'Sign In'}
            </Button>
          </Form.Item>
        </Form>

        <div style={{ 
          marginTop: 24, 
          padding: '16px', 
          background: '#f8f9fa', 
          borderRadius: '8px',
          textAlign: 'center',
          border: '1px solid #e9ecef'
        }}>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            🔐 Secure admin access for certificate management
          </Text>
        </div>
      </Card>
    </div>
  );
}