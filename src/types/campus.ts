export type AppStage = 'passkey' | 'hero' | 'workspace';

export type WorkspacePage =
  | 'dashboard'
  | 'timetable'
  | 'assignments'
  | 'events'
  | 'lost-found'
  | 'study-planner'
  | 'settings';

export type ThemeMode = 'dark' | 'light';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat';

export interface TimetableSession {
  id: string;
  day: DayOfWeek;
  courseCode: string;
  title: string;
  instructor: string;
  room: string;
  startTime: string;
  endTime: string;
  type: 'Lecture' | 'Lab' | 'Studio' | 'Seminar';
  attendanceRate: number;
  notes?: string;
}

export type AssignmentStatus = 'pending' | 'completed' | 'overdue';

export interface AssignmentItem {
  id: string;
  title: string;
  courseCode: string;
  subject: string;
  dueDate: string;
  dueLabel: string;
  status: AssignmentStatus;
  priority: 'High' | 'Medium' | 'Normal';
  estimatedHours: number;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Hackathon' | 'Workshop' | 'Cultural' | 'Symposium';
  dateLabel: string;
  timeLabel: string;
  venue: string;
  organizer: string;
  spotsLeft: number;
  registered: boolean;
  description: string;
  image?: string;
}

export interface LostFoundItem {
  id: string;
  title: string;
  status: 'lost' | 'found' | 'resolved';
  category: string;
  location: string;
  dateReported: string;
  reporter: string;
  contact: string;
  description: string;
}

export interface StudyGoal {
  id: string;
  title: string;
  subject: string;
  completedMinutes: number;
  targetMinutes: number;
  completed: boolean;
}

export interface NotificationItem {
  id: string;
  title: string;
  detail: string;
  timeAgo: string;
  read: boolean;
  targetPage: WorkspacePage;
}

export interface UserProfile {
  name: string;
  firstName: string;
  email: string;
  studentId: string;
  major: string;
  semester: string;
  avatar: string;
  dailyFocusTargetHours: number;
  notificationsEnabled: boolean;
  compactMode: boolean;
}
