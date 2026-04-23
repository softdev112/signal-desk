export const palette = {
  accent: '#ef6b4a',
  amber: '#a86612',
  amberSoft: '#fff1dd',
  background: '#edf2f7',
  blue: '#4466b3',
  blueSoft: '#e9eeff',
  border: '#d9e1ec',
  borderStrong: '#b8c4d5',
  green: '#2d7a57',
  greenSoft: '#e4f3ea',
  hero: '#0f2034',
  heroBorder: '#334763',
  heroSoft: '#182b43',
  heroText: '#c6d1e0',
  rose: '#9c3f68',
  roseSoft: '#fbeaf3',
  shadow: 'rgba(11, 18, 32, 0.08)',
  surface: '#ffffff',
  surfaceMuted: '#f6f8fb',
  textMuted: '#667289',
  textStrong: '#162033',
} as const;

export const statusColors = {
  blocked: {
    surface: palette.roseSoft,
    text: palette.rose,
  },
  investigating: {
    surface: palette.blueSoft,
    text: palette.blue,
  },
  open: {
    surface: palette.amberSoft,
    text: palette.amber,
  },
  resolved: {
    surface: palette.greenSoft,
    text: palette.green,
  },
} as const;

export const severityColors = {
  critical: {
    surface: '#fde5ea',
    text: '#ad3850',
  },
  high: {
    surface: '#fff0dc',
    text: '#b5680c',
  },
  low: {
    surface: '#edf7ef',
    text: '#2d7a57',
  },
  medium: {
    surface: '#eef0fb',
    text: '#5961a3',
  },
} as const;
