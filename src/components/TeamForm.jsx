import { Form, Input, Modal } from 'antd';
import { useSelector, useDispatch } from 'react-redux';
import { addTeam, updateTeam } from '../store/orgSlice';
import { genId } from '../utils/helpers';


export default function TeamForm({ open, onClose, team, departmentId }) {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const teams = useSelector((s) => s.org.teams);
  const isEdit = !!team;

  const handleOk = () => {
    form.validateFields().then(({ name }) => {
      const trimmed = name.trim();

      // Duplicate name check
      const duplicate = teams.some(
        (t) => t.name.toLowerCase() === trimmed.toLowerCase() && t.id !== team?.id
      );
      if (duplicate) {
        form.setFields([{ name: 'name', errors: ['A team with this name already exists.'] }]);
        return;
      }

      if (isEdit) {
        dispatch(updateTeam({ id: team.id, fields: { name: trimmed } }));
      } else {
        dispatch(addTeam({ id: genId('team'), name: trimmed, departmentId, leaderId: null }));
      }
      form.resetFields();
      onClose();
    });
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title={isEdit ? `Edit "${team.name}"` : 'Create New Team'}
      open={open}
      onOk={handleOk}
      onCancel={handleCancel}
      okText={isEdit ? 'Save' : 'Create'}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ name: team?.name ?? '' }}
      >
        <Form.Item
          name="name"
          label="Team Name"
          rules={[{ required: true, message: 'Team name is required' }]}
        >
          <Input placeholder="e.g. Frontend Team" />
        </Form.Item>
      </Form>
    </Modal>
  );
}
