export type WeekDay = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface WorkspaceSettings {
  companyName: string;
  defaultTimezone: string;
  workWeek: WeekDay[];
  checkInWindow: {
    start: string; 
    end: string;   
  };
}