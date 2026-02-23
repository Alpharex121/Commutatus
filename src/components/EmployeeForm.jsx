import { Form, Input, Select, Modal } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { addEmployee, updateEmployee } from '../store/orgSlice';
import { genId } from '../utils/helpers';

export default function EmployeeForm({ open, onClose, employee, defaultTeamId }) {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const { teams, departments } = useSelector((s) => s.org);
  const isEdit = !!employee;

  const teamIsFixed = !isEdit && !!defaultTeamId;
  const fixedTeam = teamIsFixed ? teams.find((t) => t.id === defaultTeamId) : null;

  const handleOk = () => {
    form.validateFields().then((values) => {
      if (isEdit) {
        dispatch(updateEmployee({ id: employee.id, fields: values }));
      } else {
        const teamId = teamIsFixed ? defaultTeamId : values.teamId;
        const team = teams.find((t) => t.id === teamId);
        dispatch(addEmployee({
          id: genId('emp'),
          ...values,
          role: 'member',
          teamId,
          departmentId: team?.departmentId ?? null,
        }));
      }
      form.resetFields();
      onClose();
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  const initialValues = isEdit
    ? { name: employee.name, phone: employee.phone, email: employee.email }
    : {};

  return (
    <Modal
      title={isEdit ? 'Edit Employee' : `Add Member${fixedTeam ? ` to ${fixedTeam.name}` : ''}`}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText={isEdit ? 'Save' : 'Add'}
      destroyOnClose
    >
      <Form form={form} layout="vertical" initialValues={initialValues}>
        <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Name is required' }]}>
          <Input placeholder="Full name" />
        </Form.Item>
        <Form.Item
          name="phone"
          label="Phone Number"
          rules={[
            { required: true, message: 'Phone is required' },
            { pattern: /^\d{7,15}$/, message: 'Enter a valid phone number' },
          ]}
        >
          <Input placeholder="Phone" />
        </Form.Item>
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Email is required' },
            { type: 'email', message: 'Enter a valid email' },
          ]}
        >
          <Input placeholder="Email" />
        </Form.Item>

        {/* Only show team selector when adding globally (no fixed team) and not editing */}
        {!isEdit && !teamIsFixed && (
          <Form.Item name="teamId" label="Team" rules={[{ required: true, message: 'Select a team' }]}>
            <Select placeholder="Select team" showSearch optionFilterProp="children">
              {departments.map((dept) => (
                <Select.OptGroup key={dept.id} label={dept.name}>
                  {teams
                    .filter((t) => t.departmentId === dept.id)
                    .map((t) => (
                      <Select.Option key={t.id} value={t.id}>
                        {t.name}
                      </Select.Option>
                    ))}
                </Select.OptGroup>
              ))}
            </Select>
          </Form.Item>
        )}
      </Form>
    </Modal>
  );
}
