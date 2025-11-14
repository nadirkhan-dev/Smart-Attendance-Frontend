import { useState } from 'react';
import { Save, X } from 'lucide-react';
import Button from '../../common/Button';
import Input from '../../common/Input';
import type { WorkspaceSettings, WeekDay } from '../types/settingsTypes';

interface Props {
  initialData: WorkspaceSettings;
  onSave: (data: WorkspaceSettings) => void;
  onCancel: () => void;
}

const timezones = [
  'UTC-08:00 (Pacific Time)',
  'UTC-05:00 (Eastern Time)',
  'UTC+00:00 (GMT)',
  'UTC+05:30 (India Standard Time)',
];

const weekDays: WeekDay[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function SettingsForm({ initialData, onSave, onCancel }: Props) {
  const [formData, setFormData] = useState<WorkspaceSettings>(initialData);
  const [isDirty, setIsDirty] = useState(false);

  const handleChange = <K extends keyof WorkspaceSettings>(field: K, value: WorkspaceSettings[K]) => {
    setFormData(previous => ({ ...previous, [field]: value } as WorkspaceSettings));
    setIsDirty(true);
  };

  const toggleDay = (day: WeekDay) => {
    setFormData(previous => ({
      ...previous,
      workWeek: previous.workWeek.includes(day)
        ? previous.workWeek.filter(d => d !== day)
        : [...previous.workWeek, day],
    }));
    setIsDirty(true);
  };

  const handleTimeChange = (type: 'start' | 'end', value: string) => {
    setFormData(previous => ({
      ...previous,
      checkInWindow: { ...previous.checkInWindow, [type]: value },
    }));
    setIsDirty(true);
  };

  return (
    <div className="space-y-6">
      <Input
        label="Company Name"
        value={formData.companyName}
        onChange={(event) => handleChange('companyName', event.target.value)}
        inputSize="md"
      />

      <div>
        <label className="block text-sm font-medium text-[var(--text-dark)] mb-2">Default Timezone</label>
        <select
          value={formData.defaultTimezone}
          onChange={(event) => handleChange('defaultTimezone', event.target.value)}
          className="w-full px-4 py-4 bg-gray-100 border border-[var(--border)] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)] focus:ring-opacity-50"
        >
          {timezones.map(tz => (
            <option key={tz} value={tz}>
              {tz}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-[var(--text-dark)] mb-3">Work Week</label>
        <div className="flex gap-2 flex-wrap">
          {weekDays.map(day => (
            <button
              key={day}
              type="button"
              onClick={() => toggleDay(day)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                formData.workWeek.includes(day)
                  ? 'bg-gray-900 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {day}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-[var(--text-dark)] mb-3">Check-in Window</label>
        <div className="flex items-center gap-3">
          <Input
            type="time"
            value={formData.checkInWindow.start}
            onChange={(event) => handleTimeChange('start', event.target.value)}
            inputSize="md"
          />
          <span className="text-gray-500">to</span>
          <Input
            type="time"
            value={formData.checkInWindow.end}
            onChange={(event) => handleTimeChange('end', event.target.value)}
            inputSize="md"
          />
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Late arrivals will be flagged outside this window
        </p>
      </div>
      <div className="flex items-center gap-3 pt-4">
        <Button variant="secondary" onClick={onCancel}>
          <X className="w-4 h-4" /> Cancel
        </Button>
        <Button
          variant="dark"
          onClick={() => onSave(formData)}
          disabled={!isDirty}
          className={!isDirty ? 'opacity-50 cursor-not-allowed' : ''}
        >
          <Save className="w-4 h-4" /> Save Changes
        </Button>
      </div>
    </div>
  );
}
