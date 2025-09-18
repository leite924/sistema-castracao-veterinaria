export { StatsCard } from './StatsCard';
export { ChartCard } from './ChartCard';
export { UpcomingAppointments } from './UpcomingAppointments';

// Export common chart data interface
export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}