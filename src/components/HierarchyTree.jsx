import { useState } from 'react';
import {
  Tag, Button, Tooltip, Popconfirm, Space, Badge,
} from 'antd';
import {
  EditOutlined, DeleteOutlined, SwapOutlined,
  ArrowUpOutlined, PlusOutlined, FolderAddOutlined,
} from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { removeEmployee, promoteEmployee } from '../store/orgSlice';
import { ROLE_LABELS, filterEmployees } from '../utils/helpers';
import EmployeeForm from './EmployeeForm';
import MoveEmployeeModal from './MoveEmployeeModal';
import TeamForm from './TeamForm';

const ROLE_COLOR = {
  ceo:    'purple',
  head:   'blue',
  leader: 'geekblue',
  member: 'default',
};


function EmployeeRow({ emp, filterQuery, onEdit, onMove, onDelete, onPromote }) {
  const isMatch = filterQuery && filterEmployees([emp], filterQuery).length > 0;

  return (
    <div className={`flex items-center gap-2 px-2 py-1.5 rounded transition-colors duration-200 ${isMatch ? 'bg-yellow-50' : 'bg-transparent'}`}>
      <Tag color={ROLE_COLOR[emp.role]} className="min-w-[100px] text-center">
        {ROLE_LABELS[emp.role]}
      </Tag>
      <span className={`flex-1 ${emp.role !== 'member' ? 'font-semibold' : ''}`}>
        {emp.name}
      </span>
      <span className="text-gray-400 text-xs">{emp.email}</span>
      <span className="text-gray-400 text-xs ml-2">{emp.phone}</span>

 
      {emp.role !== 'ceo' && emp.role !== 'head' && (
        <Space size={4}>
          <Tooltip title="Edit">
            <Button size="small" icon={<EditOutlined />} onClick={() => onEdit(emp)} />
          </Tooltip>
          {emp.role === 'member' && (
            <>
              <Tooltip title="Move to another team">
                <Button size="small" icon={<SwapOutlined />} onClick={() => onMove(emp)} />
              </Tooltip>
              <Tooltip title="Promote to Team Leader">
                <Popconfirm
                  title={`Promote ${emp.name} to Team Leader?`}
                  description="The current leader will become a member."
                  onConfirm={() => onPromote(emp.id)}
                  okText="Promote"
                  cancelText="Cancel"
                >
                  <Button size="small" icon={<ArrowUpOutlined />} />
                </Popconfirm>
              </Tooltip>
            </>
          )}
          <Tooltip title="Remove">
            <Popconfirm
              title={`Remove ${emp.name}?`}
              onConfirm={() => onDelete(emp.id)}
              okText="Yes"
              cancelText="No"
            >
              <Button size="small" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </Tooltip>
        </Space>
      )}


      {emp.role === 'head' && (
        <Tooltip title="Edit">
          <Button size="small" icon={<EditOutlined />} onClick={() => onEdit(emp)} />
        </Tooltip>
      )}
    </div>
  );
}


function TeamSection({
  team, filterQuery, onEdit, onMove, onDelete, onPromote,
  onAddMember, onEditTeam, onSelectNode, selectedNodeId,
}) {
  const employees = useSelector((s) => s.org.employees);
  const leader = employees.find((e) => e.id === team.leaderId);
  const members = employees.filter((e) => e.teamId === team.id && e.role === 'member');

  const isFiltering = !!filterQuery?.trim();
  const visibleLeader = isFiltering
    ? (leader && filterEmployees([leader], filterQuery).length > 0 ? leader : null)
    : leader;
  const visibleMembers = isFiltering ? filterEmployees(members, filterQuery) : members;

  const isSelected = selectedNodeId === team.id;

  return (
    <div className="ml-6 mb-2 border-l-2 border-gray-300 pl-3">

      <div
        className={`flex items-center gap-2 mb-1 cursor-pointer px-1.5 py-1 rounded transition-colors duration-150 ${isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
        onClick={() => onSelectNode(team.id === selectedNodeId ? null : team.id)}
      >
        <Tag color="cyan">Team</Tag>
        <span className="font-semibold">{team.name}</span>
        <Badge count={members.length + (leader ? 1 : 0)} color="default" className="ml-1" />
        <Space size={4} className="ml-auto">
          <Tooltip title="Edit team name">
            <Button
              size="small"
              icon={<EditOutlined />}
              onClick={(e) => { e.stopPropagation(); onEditTeam(team); }}
            />
          </Tooltip>
          <Tooltip title="Add member">
            <Button
              size="small"
              type="primary"
              ghost
              icon={<PlusOutlined />}
              onClick={(e) => { e.stopPropagation(); onAddMember(team.id); }}
            />
          </Tooltip>
        </Space>
      </div>


      {visibleLeader && (
        <EmployeeRow
          emp={visibleLeader}
          filterQuery={filterQuery}
          onEdit={onEdit}
          onMove={onMove}
          onDelete={onDelete}
          onPromote={onPromote}
        />
      )}
      {!visibleLeader && !isFiltering && (
        <p className="ml-4 text-gray-300 italic text-xs">No team leader assigned</p>
      )}

      <div className="ml-4">
        {visibleMembers.map((m) => (
          <EmployeeRow
            key={m.id}
            emp={m}
            filterQuery={filterQuery}
            onEdit={onEdit}
            onMove={onMove}
            onDelete={onDelete}
            onPromote={onPromote}
          />
        ))}
      </div>
    </div>
  );
}


export default function HierarchyTree({ filterQuery, selectedNodeId, onSelectNode }) {
  const dispatch = useDispatch();
  const { departments, teams, employees } = useSelector((s) => s.org);

  const [editingEmp, setEditingEmp] = useState(null);
  const [movingEmp, setMovingEmp] = useState(null);
  const [addToTeamId, setAddToTeamId] = useState(null);
  const [editingTeam, setEditingTeam] = useState(null);
  const [newTeamDeptId, setNewTeamDeptId] = useState(null);

  const ceo = employees.find((e) => e.role === 'ceo');
  const handleDelete = (id) => dispatch(removeEmployee(id));
  const handlePromote = (id) => dispatch(promoteEmployee(id));

  return (
    <div>

      {ceo && (
        <div className="mb-4">
          <EmployeeRow
            emp={ceo}
            filterQuery={filterQuery}
            onEdit={setEditingEmp}
            onMove={() => {}}
            onDelete={handleDelete}
            onPromote={() => {}}
          />
        </div>
      )}


      {departments.map((dept) => {
        const head = employees.find((e) => e.id === dept.headId);
        const deptTeams = teams.filter((t) => t.departmentId === dept.id);
        const isDeptSelected = selectedNodeId === dept.id;

        const isFiltering = !!filterQuery?.trim();
        if (isFiltering) {
          const deptEmployees = employees.filter((e) =>
            deptTeams.some((t) => t.id === e.teamId)
          );
          if (filterEmployees(deptEmployees, filterQuery).length === 0) return null;
        }

        return (
          <div key={dept.id} className="mb-5">
      
            <div
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-gray-200 cursor-pointer mb-2 transition-colors duration-150 ${isDeptSelected ? 'bg-indigo-50' : 'bg-gray-50 hover:bg-gray-100'}`}
              onClick={() => onSelectNode(dept.id === selectedNodeId ? null : dept.id)}
            >
              <Tag color="blue">Department</Tag>
              <span className="font-bold text-base">{dept.name}</span>
              {head && <span className="text-gray-500 ml-2">— {head.name}</span>}
              <Tooltip title="Add a team to this department">
                <Button
                  size="small"
                  icon={<FolderAddOutlined />}
                  className="ml-auto"
                  onClick={(e) => { e.stopPropagation(); setNewTeamDeptId(dept.id); }}
                >
                  New Team
                </Button>
              </Tooltip>
            </div>


            {deptTeams
              .filter((team) => {
                if (!filterQuery?.trim()) return true;
                const teamEmps = employees.filter((e) => e.teamId === team.id);
                return filterEmployees(teamEmps, filterQuery).length > 0;
              })
              .map((team) => (
                <TeamSection
                  key={team.id}
                  team={team}
                  filterQuery={filterQuery}
                  onEdit={setEditingEmp}
                  onMove={setMovingEmp}
                  onDelete={handleDelete}
                  onPromote={handlePromote}
                  onAddMember={setAddToTeamId}
                  onEditTeam={setEditingTeam}
                  onSelectNode={onSelectNode}
                  selectedNodeId={selectedNodeId}
                />
              ))}
          </div>
        );
      })}


      <EmployeeForm open={!!editingEmp} employee={editingEmp} onClose={() => setEditingEmp(null)} />
      <EmployeeForm open={!!addToTeamId} employee={null} defaultTeamId={addToTeamId} onClose={() => setAddToTeamId(null)} />
      <MoveEmployeeModal open={!!movingEmp} employee={movingEmp} onClose={() => setMovingEmp(null)} />
      <TeamForm open={!!editingTeam} team={editingTeam} departmentId={editingTeam?.departmentId} onClose={() => setEditingTeam(null)} />
      <TeamForm open={!!newTeamDeptId && !editingTeam} team={null} departmentId={newTeamDeptId} onClose={() => setNewTeamDeptId(null)} />
    </div>
  );
}
