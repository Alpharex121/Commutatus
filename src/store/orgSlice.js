import { createSlice } from '@reduxjs/toolkit';
import { seedData } from '../data/seed';

const orgSlice = createSlice({
  name: 'org',
  initialState: {
    departments: seedData.departments,
    teams: seedData.teams,
    employees: seedData.employees,
  },

  reducers: {

    addEmployee(state, { payload }) {
      state.employees.push(payload);
    },

    updateEmployee(state, { payload: { id, fields } }) {
      const emp = state.employees.find((e) => e.id === id);
      if (emp) Object.assign(emp, fields);
    },

    removeEmployee(state, { payload: id }) {
      state.employees = state.employees.filter((e) => e.id !== id);
      state.teams.forEach((t) => {
        if (t.leaderId === id) t.leaderId = null;
      });
    },

    moveEmployee(state, { payload: { employeeId, newTeamId } }) {
      const emp = state.employees.find((e) => e.id === employeeId);
      if (emp) {
        emp.teamId = newTeamId;
        emp.role = 'member';
      }
    },

    promoteEmployee(state, { payload: employeeId }) {
      const emp = state.employees.find((e) => e.id === employeeId);
      if (!emp || emp.role !== 'member') return;

      const team = state.teams.find((t) => t.id === emp.teamId);
      if (!team) return;

  
      if (team.leaderId) {
        const oldLeader = state.employees.find((e) => e.id === team.leaderId);
        if (oldLeader) oldLeader.role = 'member';
      }

      emp.role = 'leader';
      team.leaderId = employeeId;
    },


    addTeam(state, { payload }) {
      state.teams.push(payload);
    },

    updateTeam(state, { payload: { id, fields } }) {
      const team = state.teams.find((t) => t.id === id);
      if (team) Object.assign(team, fields);
    },

    addDepartment(state, { payload }) {
      state.departments.push(payload);
    },

    updateDepartment(state, { payload: { id, fields } }) {
      const dept = state.departments.find((d) => d.id === id);
      if (dept) Object.assign(dept, fields);
    },
  },
});

export const {
  addEmployee, updateEmployee, removeEmployee, moveEmployee, promoteEmployee,
  addTeam, updateTeam,
  addDepartment, updateDepartment,
} = orgSlice.actions;

export default orgSlice.reducer;
