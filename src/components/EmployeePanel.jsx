import { Drawer, List, Tag, Empty } from 'antd';
import { useSelector } from 'react-redux';
import { ROLE_LABELS } from '../utils/helpers';

const ROLE_COLOR = {
  head:   'blue',
  leader: 'geekblue',
  member: 'default',
};

export default function EmployeePanel({ selectedNodeId, onClose }) {
  const { departments, teams, employees } = useSelector((s) => s.org);

  if (!selectedNodeId) return null;

  const dept = departments.find((d) => d.id === selectedNodeId);
  const team = teams.find((t) => t.id === selectedNodeId);

  let title = '';
  let list = [];

  if (dept) {
    title = `All employees under: ${dept.name}`;
    const teamIds = teams.filter((t) => t.departmentId === dept.id).map((t) => t.id);
    const head = employees.find((e) => e.id === dept.headId);
    const teamMembers = employees.filter((e) => teamIds.includes(e.teamId));
    list = head ? [head, ...teamMembers] : teamMembers;
  } else if (team) {
    title = `All employees under: ${team.name}`;
    list = employees.filter((e) => e.teamId === team.id);
  }

  return (
    <Drawer
      title={title}
      open={!!selectedNodeId}
      onClose={onClose}
      width={400}
      placement="right"
    >
      {list.length === 0 ? (
        <Empty description="No employees found" />
      ) : (
        <List
          dataSource={list}
          renderItem={(emp) => (
            <List.Item key={emp.id}>
              <List.Item.Meta
                title={emp.name}
                description={
                  <span className="text-gray-500 text-sm">
                    {emp.email} · {emp.phone}
                  </span>
                }
              />
              <Tag color={ROLE_COLOR[emp.role] ?? 'default'}>
                {ROLE_LABELS[emp.role]}
              </Tag>
            </List.Item>
          )}
        />
      )}
    </Drawer>
  );
}
