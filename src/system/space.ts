export const OWNER = 'Raha'

export const statusMessages = [
  'DESKSPACE READY · PICK ONE THING',
  'GYM PLAN LOADED · WEEKLY SPLIT ACTIVE',
  'SUBSCRIPTIONS CHECKED · NO SURPRISES',
  'NOTES OPEN · IDEAS WAITING',
  'RAHA MODE · QUIET FOCUS',
]

export const subscriptions = [
  { name: 'Disney+', detail: 'Membership', cost: 'Rp 119.000', due: '6 Aug', cycle: 'monthly' },
  { name: 'Getcontact', detail: 'Subscription', cost: 'Rp 19.000', due: '6 Aug', cycle: 'monthly' },
  { name: 'iCloud+', detail: '2 TB storage', cost: 'Rp 169.000', due: '4 Aug', cycle: 'monthly' },
  { name: 'YouTube', detail: 'Premium', cost: 'Rp 89.000', due: '17 Aug', cycle: 'monthly' },
  { name: 'Cursor', detail: 'Editor subscription', cost: '$20', due: '21st monthly', cycle: 'monthly' },
  { name: 'Goodnotes', detail: 'AI Notes, Docs, PDF', cost: 'Rp 169.000', due: '28 Jan 2027', cycle: 'yearly' },
  { name: 'rfs-deck', detail: 'Cloudflare Domain', cost: '$11', due: 'Annual', cycle: 'yearly' },
]

export const gymWeek = [
  {
    day: 'Mon',
    focus: 'Upper Body A',
    detail: 'Chest · back · shoulders',
    duration: '~60–75 min',
    sections: [
      { title: 'Warm-up', items: ['5 mins slow flat treadmill walk to raise core temperature'] },
      {
        title: 'Lifting',
        items: [
          'Dumbbell Flat Bench Press: 3 sets x 8-10 reps, rest 2 mins',
          'Lat Pulldown Machine: 3 sets x 10-12 reps, rest 90 secs',
          'Incline Dumbbell Flies: 3 sets x 12 reps, rest 90 secs',
          'Dumbbell Lateral Raises: 3 sets x 15 reps, rest 60 secs',
        ],
      },
      { title: 'Post-workout', items: ['Treadmill to clear 8k-10k steps + 10-15 mins sauna'] },
    ],
  },
  {
    day: 'Tue',
    focus: 'Lower Body A',
    detail: 'Quads · calves',
    duration: '~45–60 min',
    sections: [
      { title: 'Warm-up', items: ['5 mins slow treadmill walk'] },
      {
        title: 'Lifting',
        items: [
          'Dumbbell Goblet Squat: 3 sets x 8-10 reps, rest 2 mins',
          'Leg Extensions: 2 sets x 12-15 reps, rest 90 secs',
          'Standing Calf Raises: 4 sets x 15 reps, rest 60 secs',
        ],
      },
      { title: 'Post-workout', items: ['Treadmill to clear step goal + 10-15 mins sauna'] },
    ],
  },
  {
    day: 'Wed',
    focus: 'Active Recovery',
    detail: 'Cardio · jacuzzi · no lift',
    duration: '~45–75 min',
    sections: [
      { title: 'Lifting', items: ['Strictly no weights today. Give joints a break.'] },
      { title: 'Cardio', items: ['30-45 mins steady-state treadmill walk or low-intensity pool laps'] },
      { title: 'Recovery', items: ['Full jacuzzi session to flush lower-body soreness and lower cortisol'] },
    ],
  },
  {
    day: 'Thu',
    focus: 'Upper Body B',
    detail: 'Shoulders · arms · upper back',
    duration: '~60–75 min',
    sections: [
      { title: 'Warm-up', items: ['5 mins slow treadmill walk'] },
      {
        title: 'Lifting',
        items: [
          'Seated Overhead Dumbbell Press: 3 sets x 8-10 reps, rest 2 mins',
          'Chest-Supported Dumbbell Row: 3 sets x 10-12 reps, rest 90 secs',
          'Incline Dumbbell Bench Press: 3 sets x 10-12 reps, rest 90 secs',
          'Bicep Dumbbell Curls: 3 sets x 12 reps, rest 60 secs',
          'Tricep Rope Pushdowns: 3 sets x 12 reps, rest 60 secs',
        ],
      },
      { title: 'Post-workout', items: ['Treadmill to clear step goal + 10-15 mins sauna'] },
    ],
  },
  {
    day: 'Fri',
    focus: 'Lower Body B',
    detail: 'Hamstrings · glutes · core',
    duration: '~55–70 min',
    sections: [
      { title: 'Warm-up', items: ['5 mins slow treadmill walk'] },
      {
        title: 'Lifting',
        items: [
          'Romanian Deadlifts: 3 sets x 8-10 reps, rest 2 mins',
          'Lying or Seated Leg Curl Machine: 3 sets x 10-12 reps, rest 90 secs',
          'Walking Lunges: 3 sets x 10 steps per leg, rest 90 secs',
          'Plank: 3 max holds, rest 60 secs',
        ],
      },
      { title: 'Post-workout', items: ['Treadmill to clear step goal + 10-15 mins sauna'] },
    ],
  },
  {
    day: 'Sat',
    focus: 'Express Cardio & Spa',
    detail: 'Cardio · core · spa',
    duration: '~45–60 min',
    sections: [
      { title: 'Cardio', items: ['30 mins steady walking on the treadmill'] },
      { title: 'Core', items: ['3 sets hanging knee raises or standard crunches'] },
      { title: 'Recovery', items: ['Sauna and jacuzzi before traveling back to Denpasar'] },
      { title: 'Reset', items: ['Take laundry home'] },
    ],
  },
  {
    day: 'Sun',
    focus: 'Sunday Reset',
    detail: 'Plan · prep · sleep',
    duration: '~30–45 min',
    sections: [
      { title: 'Rest', items: ['No lifting: full rest day'] },
      { title: 'Planning', items: ['Plan workouts and check the weekly schedule'] },
      { title: 'Food', items: ['Meal prep or choose simple high-protein meals'] },
      { title: 'Prep', items: ['Pack gym bag, wash clothes, and restock essentials'] },
      { title: 'Sleep', items: ['Early night: prioritize sleep before Monday upper body'] },
    ],
  },
]

export const priorities = [
  'Pay upcoming subscriptions',
  'Pack gym clothes before bed',
  'Review weekly budget',
  'Clear desk before shutdown',
]

export const habits = [
  { label: 'Train', done: 4, total: 5 },
  { label: 'Water', done: 6, total: 7 },
  { label: 'Sleep', done: 5, total: 7 },
]

export const notes = [
  'Add meal plan card',
  'Track classes / deadlines',
  'Wishlist: books, gear, tech',
  'Make Sunday reset checklist',
]
