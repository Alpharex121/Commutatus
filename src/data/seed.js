export const seedData = {
  departments: [
    { id: 'dept-hr',  name: 'Head of Staff / HR',     headId: 'emp-hr-head'  },
    { id: 'dept-eng', name: 'Head of Engineering',     headId: 'emp-eng-head' },
    { id: 'dept-des', name: 'Head of Design',          headId: 'emp-des-head' },
  ],

  teams: [

    { id: 'team-hr-1', name: 'HR Team 1',      departmentId: 'dept-hr',  leaderId: 'emp-hr1-lead' },
    { id: 'team-hr-2', name: 'HR Team 2',      departmentId: 'dept-hr',  leaderId: 'emp-hr2-lead' },

    { id: 'team-eng-1', name: 'Eng Team 1',    departmentId: 'dept-eng', leaderId: 'emp-eng1-lead' },
    { id: 'team-eng-2', name: 'Eng Team 2',    departmentId: 'dept-eng', leaderId: 'emp-eng2-lead' },
 
    { id: 'team-des-1', name: 'Design Team 1', departmentId: 'dept-des', leaderId: 'emp-des1-lead' },
  ],

  employees: [

    {
      id: 'emp-ceo', name: 'Alice Johnson', phone: '1000000001',
      email: 'ceo@company.com', role: 'ceo', teamId: null,
    },

    {
      id: 'emp-hr-head', name: 'Bob Williams',  phone: '1000000002',
      email: 'hr.head@company.com', role: 'head', departmentId: 'dept-hr', teamId: null,
    },
    {
      id: 'emp-eng-head', name: 'Carol Martinez', phone: '1000000003',
      email: 'eng.head@company.com', role: 'head', departmentId: 'dept-eng', teamId: null,
    },
    {
      id: 'emp-des-head', name: 'David Kim',      phone: '1000000004',
      email: 'des.head@company.com', role: 'head', departmentId: 'dept-des', teamId: null,
    },

    {
      id: 'emp-hr1-lead', name: 'Eva Brown', phone: '1000000005',
      email: 'eva@company.com', role: 'leader', teamId: 'team-hr-1',
    },
    {
      id: 'emp-hr1-m1', name: 'Frank Davis', phone: '1000000006',
      email: 'frank@company.com', role: 'member', teamId: 'team-hr-1',
    },
    {
      id: 'emp-hr1-m2', name: 'Grace Lee', phone: '1000000007',
      email: 'grace@company.com', role: 'member', teamId: 'team-hr-1',
    },

    {
      id: 'emp-hr2-lead', name: 'Henry Wilson', phone: '1000000008',
      email: 'henry@company.com', role: 'leader', teamId: 'team-hr-2',
    },
    {
      id: 'emp-hr2-m1', name: 'Iris Chen', phone: '1000000009',
      email: 'iris@company.com', role: 'member', teamId: 'team-hr-2',
    },


    {
      id: 'emp-eng1-lead', name: 'Jack Turner', phone: '1000000010',
      email: 'jack@company.com', role: 'leader', teamId: 'team-eng-1',
    },
    {
      id: 'emp-eng1-m1', name: 'Karen Scott', phone: '1000000011',
      email: 'karen@company.com', role: 'member', teamId: 'team-eng-1',
    },
    {
      id: 'emp-eng1-m2', name: 'Leo Adams', phone: '1000000012',
      email: 'leo@company.com', role: 'member', teamId: 'team-eng-1',
    },


    {
      id: 'emp-eng2-lead', name: 'Mia Nelson', phone: '1000000013',
      email: 'mia@company.com', role: 'leader', teamId: 'team-eng-2',
    },
    {
      id: 'emp-eng2-m1', name: 'Noah Baker', phone: '1000000014',
      email: 'noah@company.com', role: 'member', teamId: 'team-eng-2',
    },


    {
      id: 'emp-des1-lead', name: 'Olivia White', phone: '1000000015',
      email: 'olivia@company.com', role: 'leader', teamId: 'team-des-1',
    },
    {
      id: 'emp-des1-m1', name: 'Paul Harris', phone: '1000000016',
      email: 'paul@company.com', role: 'member', teamId: 'team-des-1',
    },
    {
      id: 'emp-des1-m2', name: 'Quinn Clark', phone: '1000000017',
      email: 'quinn@company.com', role: 'member', teamId: 'team-des-1',
    },
  ],
};
