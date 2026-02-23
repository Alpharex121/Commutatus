import { useState } from 'react';
import { Form, Select, Modal, Alert } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { moveEmployee } from '../store/orgSlice';

export default function MoveEmployeeModal({ open, onClose, employee }) {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { teams, departments } = useSelector((s) => s.org);
  const [error, setError] = useState('');

  if (!employee) return null;

  const currentTeam = teams.find((t) => t.id === employee.teamId);
  const sameDeptTeams = teams.filter(
    (t) => t.departmentId === currentTeam?.departmentId && t.id !== employee.teamId
  );

  const handleOk = () => {
    form.validateFields().then(({ newTeamId }) => {

      const newTeam = teams.find((t) => t.id === newTeamId);
      if (newTeam?.departmentId !== currentTeam?.departmentId) {
        setError('Cannot move employee across departments');
        return;
      }
      dispatch(moveEmployee({ employeeId: employee.id, newTeamId }));
      setError('');
      form.resetFields();
      onClose();
    });
  };

  const handleCancel = () => {
    setError('');
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={`Move ${employee.name} to another team`}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText="Move"
      destroyOnClose
    >
      {error && (
        <Alert message={error} type="error" showIcon style={{ marginBottom: 12 }} />
      )}
      <p style={{ marginBottom: 12 }}>
        Current team: <strong>{currentTeam?.name ?? '—'}</strong>
        {' '}({departments.find((d) => d.id === currentTeam?.departmentId)?.name})
      </p>
      {sameDeptTeams.length === 0 ? (
        <Alert
          message="No other teams available in this department."
          type="warning"
          showIcon
        />
      ) : (
        <Form form={form} layout="vertical">
          <Form.Item name="newTeamId" label="Move to team" rules={[{ required: true }]}>
            <Select placeholder="Select a team" optionFilterProp="children">
              {sameDeptTeams.map((t) => (
                <Select.Option key={t.id} value={t.id}>
                  {t.name}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Form>
      )}
    </Modal>
  );
}
