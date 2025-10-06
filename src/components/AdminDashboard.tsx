'use client';

import React, { useState, useEffect } from 'react';
import { 
  Layout, Menu, Card, Table, Button, Modal, Form, Input, Select, 
  DatePicker, Space, Typography, Tag, message, Drawer, Statistic,
  Row, Col, Popconfirm, Tooltip, Dropdown
} from 'antd';
import { 
  PlusOutlined, EditOutlined, DeleteOutlined, 
  LogoutOutlined, SettingOutlined, FileTextOutlined,
  DashboardOutlined, SafetyOutlined, UserOutlined, DownOutlined
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import dayjs from 'dayjs';
import certificateService from '../lib/certificateService';
import registrationService from '../lib/registrationService';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;
const { Option } = Select;

interface CertificateRecord {
  key: string;
  clientName: string;
  registrationNumber: string;
  country: string;
  address: string;
  standard: string;
  scope: string;
  issueDate: string;
  registrationDue: string;
  expiryDate: string;
  certificateStatus: 'Active' | 'Expired' | 'Revoked';
}

interface AdminDashboardProps {
  onLogout: () => void;
}

const handleLogoutToHome = () => {
  // Clear authentication
  localStorage.removeItem('admin_authenticated');
  localStorage.removeItem('admin_auth_time');
  // Navigate to home page
  window.location.href = '/';
};

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [selectedMenu, setSelectedMenu] = useState('dashboard');
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CertificateRecord | null>(null);
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);
  const [isMobileMenuVisible, setIsMobileMenuVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [, setLoading] = useState(false);
  const [registrationError, setRegistrationError] = useState('');
  const [form] = Form.useForm();
  const [settingsForm] = Form.useForm();

  useEffect(() => {
    // Load certificates from Firebase
    const loadCertificates = async () => {
      try {
        setLoading(true);
        // Load all certificates from Firebase
        const allCertificates = await certificateService.getAllCertificates();
        setCertificates(allCertificates);
      } catch (error) {
        console.error('Error loading certificates:', error);
        message.error('Failed to load certificates');
      } finally {
        setLoading(false);
      }
    };

    loadCertificates();

    // Handle responsive design
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Check registration number availability
  const checkRegistrationNumber = async (registrationNumber: string, currentEditingId?: string) => {
    if (!registrationNumber) {
      setRegistrationError('');
      return;
    }

    try {
      // If editing, don't check against the current certificate's own registration number
      if (currentEditingId && editingRecord && editingRecord.registrationNumber === registrationNumber) {
        setRegistrationError('');
        return;
      }

      const exists = await registrationService.checkRegistrationExists(registrationNumber);
      if (exists) {
        setRegistrationError('This registration number already exists!');
      } else {
        setRegistrationError('');
      }
    } catch (error) {
      console.error('Error checking registration number:', error);
      setRegistrationError('');
    }
  };

  const handleAddCertificate = () => {
    setEditingRecord(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEditCertificate = (record: CertificateRecord) => {
    setEditingRecord(record);
    form.setFieldsValue({
      ...record,
      issueDate: record.issueDate ? dayjs(record.issueDate, 'DD/MM/YYYY') : null,
      registrationDue: record.registrationDue ? dayjs(record.registrationDue, 'DD/MM/YYYY') : null,
      expiryDate: record.expiryDate ? dayjs(record.expiryDate, 'DD/MM/YYYY') : null,
    });
    setIsModalVisible(true);
  };

  const reloadCertificates = async () => {
    try {
      const allCertificates = await certificateService.getAllCertificates();
      setCertificates(allCertificates);
    } catch (error) {
      console.error('Error reloading certificates:', error);
    }
  };

  const handleDeleteCertificate = async (key: string) => {
    try {
      setLoading(true);
      await certificateService.deleteCertificate(key);
      await reloadCertificates();
      message.success('Certificate deleted successfully');
    } catch (error: unknown) {
      console.error('Error deleting certificate:', error);
      const errMsg = error instanceof Error ? error.message : 'Failed to delete certificate';
      message.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields();

      const formattedValues = {
        ...values,
        issueDate: values.issueDate ? values.issueDate.format('DD/MM/YYYY') : '',
        registrationDue: values.registrationDue ? values.registrationDue.format('DD/MM/YYYY') : '',
        expiryDate: values.expiryDate ? values.expiryDate.format('DD/MM/YYYY') : '',
      };

      setLoading(true);
      if (editingRecord) {
        // Update existing record in Firebase
        await certificateService.updateCertificate(editingRecord.key, formattedValues);
        message.success('Certificate updated successfully');
      } else {
        // Add new record to Firebase
        await certificateService.addCertificate(formattedValues);
        message.success('Certificate added successfully');
      }
      await reloadCertificates();
      setIsModalVisible(false);
      setEditingRecord(null);
      form.resetFields();
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : 'Failed to save certificate';
      message.error(errMsg);
      console.error('Save failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePin = async () => {
    try {
      const values = await settingsForm.validateFields();
      
      // Check current PIN (default is 2222, or from localStorage)
      const currentPin = localStorage.getItem('admin_pin') || '2222';
      if (values.currentPin !== currentPin) {
        message.error('Current PIN is incorrect!');
        return;
      }
      
      // Save new PIN
      localStorage.setItem('admin_pin', values.newPin);
      message.success('PIN changed successfully');
      setIsSettingsVisible(false);
      settingsForm.resetFields();
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const columns: ColumnsType<CertificateRecord> = [
    {
      title: 'Registration Number',
      dataIndex: 'registrationNumber',
      key: 'registrationNumber',
      width: 150,
      fixed: 'left',
      render: (text) => <Text strong>{text}</Text>
    },
    {
      title: 'Client Name',
      dataIndex: 'clientName',
      key: 'clientName',
      width: 150,
    },
    {
      title: 'Country',
      dataIndex: 'country',
      key: 'country',
      width: 100,
    },
    {
      title: 'Standard',
      dataIndex: 'standard',
      key: 'standard',
      width: 150,
    },
    {
      title: 'Scope',
      dataIndex: 'scope',
      key: 'scope',
      width: 120,
    },
    {
      title: 'Registration Due',
      dataIndex: 'registrationDue',
      key: 'registrationDue',
      width: 130,
    },
    {
      title: 'Status',
      dataIndex: 'certificateStatus',
      key: 'certificateStatus',
      width: 100,
      render: (status) => {
        const color = status === 'Active' ? 'green' : status === 'Expired' ? 'orange' : 'red';
        return <Tag color={color}>{status}</Tag>;
      }
    },
    {
      title: 'Actions',
      key: 'actions',
      fixed: 'right',
      width: 120,
      render: (_, record) => (
        <Space>
          <Tooltip title="Edit">
            <Button 
              icon={<EditOutlined />} 
              size="small" 
              onClick={() => handleEditCertificate(record)}
            />
          </Tooltip>
          <Popconfirm
            title="Are you sure you want to delete this certificate?"
            onConfirm={() => handleDeleteCertificate(record.key)}
            okText="Yes"
            cancelText="No"
          >
            <Tooltip title="Delete">
              <Button icon={<DeleteOutlined />} size="small" danger />
            </Tooltip>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const menuItems = [
    {
      key: 'dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: 'certificates',
      icon: <SafetyOutlined />,
      label: 'Certificates',
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
  ];

  const renderMobileContent = () => {
    switch (selectedMenu) {
      case 'dashboard':
        return (
          <div>
            <Row gutter={[8, 8]} style={{ marginBottom: 16 }}>
              <Col span={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#051229' }}>
                    {certificates.length}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Total</div>
                </Card>
              </Col>
              <Col span={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#3f8600' }}>
                    {certificates.filter(c => c.certificateStatus === 'Active').length}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Active</div>
                </Card>
              </Col>
              <Col span={8}>
                <Card size="small" style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#cf1322' }}>
                    {certificates.filter(c => c.certificateStatus !== 'Active').length}
                  </div>
                  <div style={{ fontSize: '12px', color: '#666' }}>Other</div>
                </Card>
              </Col>
            </Row>
            
            <Card title="Recent Certificates" size="small">
              {certificates.slice(0, 3).map((cert) => (
                <div key={cert.key} style={{
                  padding: '12px 0',
                  borderBottom: '1px solid #f0f0f0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px' }}>{cert.registrationNumber}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{cert.clientName}</div>
                    <div style={{ fontSize: '12px', color: '#666' }}>{cert.standard}</div>
                  </div>
                  <Tag color={cert.certificateStatus === 'Active' ? 'green' : 'orange'}>
                    {cert.certificateStatus}
                  </Tag>
                </div>
              ))}
            </Card>
          </div>
        );

      case 'certificates':
        return (
          <div>
            <Button 
              type="primary" 
              icon={<PlusOutlined />} 
              onClick={handleAddCertificate}
              block
              size="large"
              style={{ 
                backgroundColor: '#051229', 
                borderColor: '#051229',
                marginBottom: 16
              }}
            >
              Add Certificate
            </Button>
            
            {/* Mobile Certificate Cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {certificates.map((cert) => (
                <Card key={cert.key} size="small">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '16px', marginBottom: '4px' }}>
                        {cert.registrationNumber}
                      </div>
                      <div style={{ fontSize: '14px', color: '#666', marginBottom: '2px' }}>
                        <strong>Client:</strong> {cert.clientName}
                      </div>
                      <div style={{ fontSize: '14px', color: '#666', marginBottom: '2px' }}>
                        <strong>Country:</strong> {cert.country}
                      </div>
                      <div style={{ fontSize: '14px', color: '#666', marginBottom: '2px' }}>
                        <strong>Standard:</strong> {cert.standard}
                      </div>
                      <div style={{ fontSize: '14px', color: '#666', marginBottom: '8px' }}>
                        <strong>Due:</strong> {cert.registrationDue}
                      </div>
                      <Tag color={cert.certificateStatus === 'Active' ? 'green' : cert.certificateStatus === 'Expired' ? 'orange' : 'red'}>
                        {cert.certificateStatus}
                      </Tag>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginLeft: '12px' }}>
                      <Button 
                        icon={<EditOutlined />} 
                        size="small" 
                        onClick={() => handleEditCertificate(cert)}
                      />
                      <Popconfirm
                        title="Delete certificate?"
                        onConfirm={() => handleDeleteCertificate(cert.key)}
                        okText="Yes"
                        cancelText="No"
                      >
                        <Button icon={<DeleteOutlined />} size="small" danger />
                      </Popconfirm>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Simple Pagination */}
            {certificates.length > 6 && (
              <div style={{ textAlign: 'center', marginTop: 16 }}>
                <Text type="secondary" style={{ fontSize: '12px' }}>
                  Showing {Math.min(6, certificates.length)} of {certificates.length} certificates
                </Text>
              </div>
            )}
          </div>
        );

      case 'settings':
        return (
          <div>
            <Card title="Security Settings">
              <Button 
                type="primary" 
                icon={<SettingOutlined />}
                onClick={() => setIsSettingsVisible(true)}
                block
                size="large"
                style={{ backgroundColor: '#051229', borderColor: '#051229' }}
              >
                Change Admin PIN
              </Button>
              <Text type="secondary" style={{ display: 'block', marginTop: 12, textAlign: 'center' }}>
                Update your admin PIN for enhanced security
              </Text>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const renderContent = () => {
    switch (selectedMenu) {
      case 'dashboard':
        return (
          <div>
            <Title level={2}>Dashboard</Title>
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
              <Col xs={24} sm={8}>
                <Card>
                  <Statistic 
                    title="Total Certificates" 
                    value={certificates.length} 
                    prefix={<FileTextOutlined />}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card>
                  <Statistic 
                    title="Active Certificates" 
                    value={certificates.filter(c => c.certificateStatus === 'Active').length} 
                    valueStyle={{ color: '#3f8600' }}
                    prefix={<SafetyOutlined />}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={8}>
                <Card>
                  <Statistic 
                    title="Expired/Revoked" 
                    value={certificates.filter(c => c.certificateStatus !== 'Active').length} 
                    valueStyle={{ color: '#cf1322' }}
                    prefix={<DeleteOutlined />}
                  />
                </Card>
              </Col>
            </Row>
            
            <Card title="Recent Certificates">
              <Table 
                columns={columns.slice(0, 4)} // Show limited columns in dashboard
                dataSource={certificates.slice(0, 5)} 
                pagination={false}
                size="small"
              />
            </Card>
          </div>
        );

      case 'certificates':
        return (
          <div>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: isMobile ? 'flex-start' : 'center', 
              marginBottom: 16,
              flexDirection: isMobile ? 'column' : 'row',
              gap: isMobile ? '16px' : '0'
            }}>
              <Title level={2} style={{ margin: 0 }}>Certificate Management</Title>
              <Button 
                type="primary" 
                icon={<PlusOutlined />} 
                onClick={handleAddCertificate}
                size="large"
                style={{ 
                  backgroundColor: '#051229', 
                  borderColor: '#051229',
                  width: isMobile ? '100%' : 'auto'
                }}
              >
                Add Certificate
              </Button>
            </div>
            
            <Card>
              <Table 
                columns={columns}
                dataSource={certificates}
                scroll={{ x: 1000 }}
                pagination={{
                  pageSize: isMobile ? 6 : 10,
                  showSizeChanger: !isMobile,
                  showQuickJumper: !isMobile,
                  showTotal: (total) => `Total ${total} certificates`,
                  simple: isMobile,
                }}
              />
            </Card>
          </div>
        );

      case 'settings':
        return (
          <div>
            <Title level={2}>Settings</Title>
            <Card title="Security Settings" style={{ maxWidth: 600 }}>
              <Button 
                type="primary" 
                icon={<SettingOutlined />}
                onClick={() => setIsSettingsVisible(true)}
                style={{ backgroundColor: '#051229', borderColor: '#051229' }}
              >
                Change Admin PIN
              </Button>
              <Text type="secondary" style={{ display: 'block', marginTop: 8 }}>
                Update your admin PIN for enhanced security
              </Text>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  if (isMobile) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
        {/* Mobile Header */}
        <div style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          backgroundColor: '#051229',
          padding: '12px 16px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Button
                type="text"
                icon={<DashboardOutlined />}
                onClick={() => setIsMobileMenuVisible(true)}
                style={{ color: 'white', padding: '4px' }}
                size="large"
              />
              <div>
                <div style={{ color: 'white', fontSize: '16px', fontWeight: 600 }}>ICQC Admin</div>
                <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>Certificate Management</div>
              </div>
            </div>
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'logout',
                    icon: <LogoutOutlined />,
                    label: 'Logout to Home',
                    onClick: handleLogoutToHome,
                  },
                ],
              }}
              placement="bottomRight"
            >
              <Button type="text" style={{ color: 'white', padding: '4px 8px' }}>
                <UserOutlined style={{ fontSize: '18px' }} />
              </Button>
            </Dropdown>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div style={{
          backgroundColor: 'white',
          borderBottom: '1px solid #f0f0f0',
          padding: '0 16px'
        }}>
          <div style={{ display: 'flex', overflowX: 'auto' }}>
            {menuItems.map((item) => (
              <Button
                key={item.key}
                type={selectedMenu === item.key ? 'primary' : 'text'}
                onClick={() => setSelectedMenu(item.key)}
                style={{
                  backgroundColor: selectedMenu === item.key ? '#051229' : 'transparent',
                  borderColor: selectedMenu === item.key ? '#051229' : 'transparent',
                  color: selectedMenu === item.key ? 'white' : '#666',
                  border: 'none',
                  borderBottom: selectedMenu === item.key ? '2px solid #051229' : '2px solid transparent',
                  borderRadius: 0,
                  minWidth: '80px',
                  height: '48px',
                  margin: 0
                }}
                icon={item.icon}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Mobile Content */}
        <div style={{ padding: '16px' }}>
          {renderMobileContent()}
        </div>

        {/* Mobile Drawer */}
        <Drawer
          title="Menu"
          placement="left"
          onClose={() => setIsMobileMenuVisible(false)}
          open={isMobileMenuVisible}
          bodyStyle={{ padding: 0, backgroundColor: '#051229' }}
          headerStyle={{ backgroundColor: '#051229', color: 'white', borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}
        >
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[selectedMenu]}
            items={menuItems}
            onClick={({ key }) => {
              setSelectedMenu(key);
              setIsMobileMenuVisible(false);
            }}
            style={{ backgroundColor: '#051229', border: 'none' }}
          />
        </Drawer>

        {/* Mobile Modals */}
        <Modal
          title={editingRecord ? 'Edit Certificate' : 'Add Certificate'}
          open={isModalVisible}
          onOk={handleModalOk}
          onCancel={() => setIsModalVisible(false)}
          okText={editingRecord ? 'Update' : 'Add'}
          width="95%"
          style={{ top: 20, maxWidth: '400px', margin: '0 auto' }}
          bodyStyle={{ maxHeight: '60vh', overflowY: 'auto', padding: '16px' }}
        >
          <Form
            form={form}
            layout="vertical"
            size="small"
          >
            <Form.Item 
              label="Client Name" 
              name="clientName"
              rules={[{ required: true, message: 'Please input client name!' }]}
            >
              <Input placeholder="Enter client name" />
            </Form.Item>

            <Form.Item 
              label="Registration Number" 
              name="registrationNumber"
              rules={[{ required: true, message: 'Please input registration number!' }]}
              validateStatus={registrationError ? 'error' : ''}
              help={registrationError || ''}
            >
              <Input 
                placeholder="e.g., ICQC-2509-001" 
                onBlur={(e) => checkRegistrationNumber(e.target.value, editingRecord?.key)}
                onChange={() => registrationError && setRegistrationError('')}
              />
            </Form.Item>

            <Form.Item 
              label="Country" 
              name="country"
              rules={[{ required: true, message: 'Please select country!' }]}
            >
              <Select placeholder="Select country">
                <Option value="Pakistan">Pakistan</Option>
                <Option value="India">India</Option>
                <Option value="UAE">UAE</Option>
                <Option value="Saudi Arabia">Saudi Arabia</Option>
                <Option value="Other">Other</Option>
              </Select>
            </Form.Item>

            <Form.Item label="Address" name="address">
              <Input placeholder="Enter address (optional)" />
            </Form.Item>

            <Form.Item 
              label="Standard" 
              name="standard"
              rules={[{ required: true, message: 'Please select standard!' }]}
            >
              <Select placeholder="Select standard">
                <Option value="ISO 9001:2015">ISO 9001:2015</Option>
                <Option value="ISO 14001:2015">ISO 14001:2015</Option>
                <Option value="ISO 45001:2018">ISO 45001:2018</Option>
                <Option value="ISO 27001:2013">ISO 27001:2013</Option>
              </Select>
            </Form.Item>

            <Form.Item 
              label="Scope" 
              name="scope"
              rules={[{ required: true, message: 'Please input scope!' }]}
            >
              <Input placeholder="Enter certification scope" />
            </Form.Item>

            <Row gutter={8}>
              <Col span={12}>
                <Form.Item label="Issue Date" name="issueDate">
                  <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" size="small" />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="Registration Due" name="registrationDue">
                  <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" size="small" />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item label="Expiry Date" name="expiryDate">
              <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" size="small" />
            </Form.Item>

            <Form.Item 
              label="Status" 
              name="certificateStatus"
              rules={[{ required: true, message: 'Please select status!' }]}
            >
              <Select placeholder="Select certificate status">
                <Option value="Active">Active</Option>
                <Option value="Expired">Expired</Option>
                <Option value="Revoked">Revoked</Option>
              </Select>
            </Form.Item>
          </Form>
        </Modal>

        <Modal
          title="Change Admin PIN"
          open={isSettingsVisible}
          onOk={handleChangePin}
          onCancel={() => setIsSettingsVisible(false)}
          okText="Change PIN"
          width="95%"
          style={{ top: 20, maxWidth: '350px', margin: '0 auto' }}
        >
          <Form form={settingsForm} layout="vertical" size="small">
            <Form.Item
              label="Current PIN"
              name="currentPin"
              rules={[
                { required: true, message: 'Please input current PIN!' },
                { len: 4, message: 'PIN must be exactly 4 digits!' },
                { pattern: /^\d+$/, message: 'PIN must contain only numbers!' }
              ]}
            >
              <Input.Password placeholder="Enter current PIN" maxLength={4} />
            </Form.Item>

            <Form.Item
              label="New PIN"
              name="newPin"
              rules={[
                { required: true, message: 'Please input new PIN!' },
                { len: 4, message: 'PIN must be exactly 4 digits!' },
                { pattern: /^\d+$/, message: 'PIN must contain only numbers!' }
              ]}
            >
              <Input.Password placeholder="Enter new 4-digit PIN" maxLength={4} />
            </Form.Item>
            
            <Form.Item
              label="Confirm PIN"
              name="confirmPin"
              dependencies={['newPin']}
              rules={[
                { required: true, message: 'Please confirm your PIN!' },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue('newPin') === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error('PINs do not match!'));
                  },
                }),
              ]}
            >
              <Input.Password placeholder="Confirm new PIN" maxLength={4} />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    );
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Desktop Sidebar */}
      <Sider 
        theme="dark" 
        width={250} 
        style={{ backgroundColor: '#051229' }}
        breakpoint="lg"
        collapsedWidth="0"
      >
        <div style={{ 
          padding: '16px', 
          textAlign: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          marginBottom: 16
        }}>
          <Title level={4} style={{ color: 'white', margin: 0 }}>ICQC Admin</Title>
          <Text type="secondary">Certificate Management</Text>
        </div>
        
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedMenu]}
          items={menuItems}
          onClick={({ key }) => setSelectedMenu(key)}
          style={{ backgroundColor: 'transparent', border: 'none' }}
        />
        
        <div style={{ position: 'absolute', bottom: 16, left: 16, right: 16 }}>
          <Button 
            type="text" 
            icon={<LogoutOutlined />} 
            onClick={onLogout}
            block
            style={{ color: 'rgba(255, 255, 255, 0.65)' }}
          >
            Logout
          </Button>
        </div>
      </Sider>

      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Title level={3} style={{ margin: 0 }}>
              {selectedMenu.charAt(0).toUpperCase() + selectedMenu.slice(1)}
            </Title>
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'logout',
                    icon: <LogoutOutlined />,
                    label: 'Logout to Home',
                    onClick: handleLogoutToHome,
                  },
                ],
              }}
              placement="bottomRight"
            >
              <Button type="text" style={{ height: 'auto', padding: '8px 12px' }}>
                <Space>
                  <UserOutlined />
                  <Text>Welcome, Admin</Text>
                  <DownOutlined />
                </Space>
              </Button>
            </Dropdown>
          </div>
        </Header>
        
        <Content style={{ margin: '24px' }}>
          {renderContent()}
        </Content>
      </Layout>

      {/* Desktop Modals */}
      {!isMobile && (
        <>
          <Modal
            title={editingRecord ? 'Edit Certificate' : 'Add New Certificate'}
            open={isModalVisible}
            onOk={handleModalOk}
            onCancel={() => setIsModalVisible(false)}
            width={800}
            okText={editingRecord ? 'Update' : 'Add'}
            style={{ top: 20 }}
            bodyStyle={{ maxHeight: '70vh', overflowY: 'auto' }}
          >
            <Form
              form={form}
              layout="vertical"
              style={{ marginTop: 16 }}
            >
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item 
                    label="Client Name" 
                    name="clientName"
                    rules={[{ required: true, message: 'Please input client name!' }]}
                  >
                    <Input placeholder="Enter client name" />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item 
                    label="Registration Number" 
                    name="registrationNumber"
                    rules={[{ required: true, message: 'Please input registration number!' }]}
                    validateStatus={registrationError ? 'error' : ''}
                    help={registrationError || ''}
                  >
                    <Input 
                      placeholder="e.g., ICQC-2509-001" 
                      onBlur={(e) => checkRegistrationNumber(e.target.value, editingRecord?.key)}
                      onChange={() => registrationError && setRegistrationError('')}
                    />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item 
                    label="Country" 
                    name="country"
                    rules={[{ required: true, message: 'Please select country!' }]}
                  >
                    <Select placeholder="Select country">
                      <Option value="Pakistan">Pakistan</Option>
                      <Option value="India">India</Option>
                      <Option value="UAE">UAE</Option>
                      <Option value="Saudi Arabia">Saudi Arabia</Option>
                      <Option value="Other">Other</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Address" name="address">
                    <Input placeholder="Enter address (optional)" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item 
                    label="Standard" 
                    name="standard"
                    rules={[{ required: true, message: 'Please select standard!' }]}
                  >
                    <Select placeholder="Select standard">
                      <Option value="ISO 9001:2015">ISO 9001:2015</Option>
                      <Option value="ISO 14001:2015">ISO 14001:2015</Option>
                      <Option value="ISO 45001:2018">ISO 45001:2018</Option>
                      <Option value="ISO 27001:2013">ISO 27001:2013</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item 
                    label="Scope" 
                    name="scope"
                    rules={[{ required: true, message: 'Please input scope!' }]}
                  >
                    <Input placeholder="Enter certification scope" />
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item label="Issue Date" name="issueDate">
                    <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Registration Due" name="registrationDue">
                    <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="Expiry Date" name="expiryDate">
                    <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item 
                label="Status" 
                name="certificateStatus"
                rules={[{ required: true, message: 'Please select status!' }]}
              >
                <Select placeholder="Select certificate status">
                  <Option value="Active">Active</Option>
                  <Option value="Expired">Expired</Option>
                  <Option value="Revoked">Revoked</Option>
                </Select>
              </Form.Item>
            </Form>
          </Modal>

          <Modal
            title="Change Admin PIN"
            open={isSettingsVisible}
            onOk={handleChangePin}
            onCancel={() => setIsSettingsVisible(false)}
            okText="Change PIN"
          >
            <Form form={settingsForm} layout="vertical">
              <Form.Item
                label="Current PIN"
                name="currentPin"
                rules={[
                  { required: true, message: 'Please input current PIN!' },
                  { len: 4, message: 'PIN must be exactly 4 digits!' },
                  { pattern: /^\d+$/, message: 'PIN must contain only numbers!' }
                ]}
              >
                <Input.Password placeholder="Enter current PIN" maxLength={4} />
              </Form.Item>

              <Form.Item
                label="New PIN"
                name="newPin"
                rules={[
                  { required: true, message: 'Please input new PIN!' },
                  { len: 4, message: 'PIN must be exactly 4 digits!' },
                  { pattern: /^\d+$/, message: 'PIN must contain only numbers!' }
                ]}
              >
                <Input.Password placeholder="Enter new 4-digit PIN" maxLength={4} />
              </Form.Item>
              
              <Form.Item
                label="Confirm PIN"
                name="confirmPin"
                dependencies={['newPin']}
                rules={[
                  { required: true, message: 'Please confirm your PIN!' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('newPin') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('PINs do not match!'));
                    },
                  }),
                ]}
              >
                <Input.Password placeholder="Confirm new PIN" maxLength={4} />
              </Form.Item>
            </Form>
          </Modal>
        </>
      )}
    </Layout>
  );
}