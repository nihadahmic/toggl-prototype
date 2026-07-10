export const PINNED_TASKS = [
  {
    id: 'project-management',
    title: 'Project management',
    project: 'StyleCo Website Redesign',
    client: 'StyleCo',
    color: 'salmon',
    tag: 'redesign',
    start: '2026-07-01',
    end: '2026-08-15',
  },
  {
    id: 'test-task-1',
    title: 'Test Task 1',
    project: 'Test Project',
    client: 'Test Client',
    color: 'teal',
    tag: null,
    start: '2026-07-13',
    end: '2026-07-13',
  },
];

export const EVENTS_BY_DATE = {
  '2026-07-13': [
    {
      id: 'researching',
      title: 'Researching',
      project: 'Test Project',
      client: 'Test Client',
      desc: 'Preparing for Assignment',
      color: 'teal',
      startHour: 9,
      endHour: 10.25,
      durationLabel: '1h 15m',
    },
    {
      id: 'daily-meetings',
      title: 'Daily Meetings',
      color: 'salmon',
      startHour: 11,
      endHour: 11 + 36 / 60,
      compact: true,
    },
  ],
};
