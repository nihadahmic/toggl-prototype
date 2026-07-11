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
];

export const DEMO_DATE = '2026-07-13';

// Ana's day before AI review: a logged-but-incomplete entry, a calendar
// event, and a planned task — all StyleCo Website Redesign work that
// hasn't been reconciled into a clean timesheet yet.
export const INITIAL_DAY_ENTRIES = {
  [DEMO_DATE]: [
    {
      id: 'entry-logged-checkout',
      kind: 'incomplete',
      title: 'Refactored API response handling for checkout endpoint',
      project: null,
      task: null,
      client: null,
      billable: false,
      startHour: 9 + 5 / 60,
      endHour: 10 + 10 / 60,
      durationLabel: '1h 5m',
    },
    {
      id: 'entry-calendar-sprint',
      kind: 'calendar',
      title: 'StyleCo sprint planning',
      startHour: 10.5,
      endHour: 11,
      durationLabel: '30m',
    },
    {
      id: 'entry-planned-pricing',
      kind: 'planned',
      title: 'Implement responsive pricing page',
      startHour: 11.25,
      endHour: 12.5,
      durationLabel: '1h 15m',
    },
    {
      id: 'entry-pr-review',
      kind: 'incomplete',
      title: 'Reviewed pull request for pricing page component',
      project: 'StyleCo Website Redesign',
      task: 'Code review',
      client: null,
      billable: true,
      startHour: 13,
      endHour: 14,
      durationLabel: '1h',
    },
    {
      // Activity-derived draft: visible on the calendar before AI review,
      // not yet a confirmed logged entry.
      id: 'entry-activity-draft',
      kind: 'activity-draft',
      apps: ['VS Code', 'GitHub', 'Chrome', 'Slack', 'Terminal'],
      startHour: 14,
      endHour: 15 + 42 / 60,
      durationLabel: '1h 42m',
    },
  ],
};

// Hardcoded "AI" drafts for the Generate Timesheet review flow. No
// inference happens at runtime — this is the full mock output set.
// Every field under `ai` is inline-editable in the panel.
export const AI_SUGGESTIONS = [
  {
    id: 'sugg-logged-checkout',
    kind: 'logged',
    entryId: 'entry-logged-checkout',
    ai: {
      description: 'Refactored API response handling for checkout endpoint',
      project: 'StyleCo Website Redesign',
      task: 'Backend development',
      billable: true,
      tags: [],
      startTime: '9:05 AM',
      endTime: '10:10 AM',
      durationLabel: '1h 5m',
    },
    status: 'pending',
  },
  {
    id: 'sugg-calendar-sprint',
    kind: 'calendar',
    entryId: 'entry-calendar-sprint',
    ai: {
      description: 'Attended StyleCo sprint planning meeting',
      project: 'StyleCo Website Redesign',
      task: 'Project management',
      billable: true,
      tags: [],
      startTime: '10:30 AM',
      endTime: '11:00 AM',
      durationLabel: '30m',
    },
    status: 'pending',
  },
  {
    id: 'sugg-planned-pricing',
    kind: 'planned',
    entryId: 'entry-planned-pricing',
    ai: {
      description: 'Implemented responsive pricing page layout',
      project: 'StyleCo Website Redesign',
      task: 'Frontend development',
      billable: true,
      tags: [],
      startTime: '11:15 AM',
      endTime: '12:30 PM',
      durationLabel: '1h 15m',
    },
    status: 'pending',
  },
  {
    id: 'sugg-pr-review',
    kind: 'logged',
    entryId: 'entry-pr-review',
    ai: {
      description: 'Reviewed pull request for pricing page component',
      project: 'StyleCo Website Redesign',
      task: 'Code review',
      billable: true,
      tags: [],
      startTime: '1:00 PM',
      endTime: '2:00 PM',
      durationLabel: '1h',
    },
    status: 'pending',
  },
  {
    id: 'sugg-activity-frontend',
    kind: 'activity',
    entryId: 'entry-activity-draft',
    ai: {
      description:
        'Implemented and tested responsive pricing page behavior, updated API integration, and reviewed pull request feedback',
      project: 'StyleCo Website Redesign',
      task: 'Frontend development',
      billable: true,
      tags: [],
      startTime: '2:00 PM',
      endTime: '3:42 PM',
      durationLabel: '1h 42m',
    },
    status: 'pending',
    activity: {
      apps: [
        { name: 'VS Code', minutes: 58 },
        { name: 'GitHub', minutes: 21 },
        { name: 'Chrome', minutes: 12 },
        { name: 'Slack', minutes: 8 },
        { name: 'Terminal', minutes: 3 },
      ],
      totalMinutes: 102,
      activeMinutes: 95,
    },
  },
];
