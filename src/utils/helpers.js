
export function genId(prefix = 'id') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}


export const ROLE_LABELS = {
  ceo:    'CEO',
  head:   'Department Head',
  leader: 'Team Leader',
  member: 'Team Member',
};


export function filterEmployees(employees, query) {
  if (!query || !query.trim()) return employees;
  const q = query.toLowerCase();
  return employees.filter(
    (e) =>
      e.name.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q)
  );
}

export function getDeptIdForTeam(teamId, teams) {
  return teams.find((t) => t.id === teamId)?.departmentId ?? null;
}
