import { Input } from 'antd';
import { SearchOutlined } from '@ant-design/icons';


export default function FilterBar({ value, onChange }) {
  return (
    <Input
      allowClear
      placeholder="Search by name, phone or email…"
      prefix={<SearchOutlined />}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ maxWidth: 360 }}
    />
  );
}
