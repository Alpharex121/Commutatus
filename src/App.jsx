import { useState } from 'react';
import { Layout, Typography, Button, Space } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import HierarchyTree from './components/HierarchyTree';
import FilterBar from './components/FilterBar';
import EmployeePanel from './components/EmployeePanel';
import EmployeeForm from './components/EmployeeForm';
import './App.css';

const { Header, Content } = Layout;
const { Title } = Typography;

export default function App() {
  const [filterQuery, setFilterQuery] = useState('');
  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [addEmpOpen, setAddEmpOpen] = useState(false);

  return (
    <Layout className="min-h-screen">
      <Header className="flex items-center justify-between px-6 sticky top-0 z-50">
        <Title level={4} className="!text-white !mb-0">
          🏢 Org Hierarchy
        </Title>
        <Space>
          <FilterBar value={filterQuery} onChange={setFilterQuery} />
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setAddEmpOpen(true)}
          >
            Add Employee
          </Button>
        </Space>
      </Header>

      <Content className="p-6 max-w-4xl mx-auto w-full">
        <HierarchyTree
          filterQuery={filterQuery}
          selectedNodeId={selectedNodeId}
          onSelectNode={setSelectedNodeId}
        />
      </Content>

      <EmployeePanel
        selectedNodeId={selectedNodeId}
        onClose={() => setSelectedNodeId(null)}
      />

      <EmployeeForm
        open={addEmpOpen}
        employee={null}
        defaultTeamId={null}
        onClose={() => setAddEmpOpen(false)}
      />
    </Layout>
  );
}
