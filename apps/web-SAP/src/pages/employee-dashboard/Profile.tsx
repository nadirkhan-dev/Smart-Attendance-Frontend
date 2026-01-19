import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Building,
  PhoneCall,
  Clock,
  TrendingUp,
  Key
} from 'lucide-react';

import StatCard from '../../components/employee-dashboard/profile/StatCard';
import ProfileHeader from '../../components/employee-dashboard/profile/ProfileHeader';
import InfoSection from '../../components/employee-dashboard/profile/InfoCard';
import ChangePasswordModal from '../../components/employee-dashboard/profile/ChangePasswordModal';

import { useProfileStore } from '../../store/employee-dashboard/profile/profile.store';

export default function Profile() {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const { data, loading, fetchProfile } = useProfileStore();

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading || !data) return null;

  /* 👇 SAME SHAPE AS profileData */
  const profileData = {
    name: data.name,
    title: data.role,
    department: data.department,
    email: data.email,
    phone: data.contact,
    office: data.department,
    employeeId: data.id,
    joinDate: data.createdAt,
    emergencyContact: { name: '—', phone: '—' },
    stats: {
      attendanceRate: data.monthlyStats.attendanceRate,
      daysPresent: data.monthlyStats.daysPresent,
      totalHours: data.monthlyStats.totalHours,
      onTimeRate: data.monthlyStats.onTimePercentage,
      totalDays: data.monthlyStats.workingDays,
    },
  };

  const {
    name,
    title,
    department,
    email,
    phone,
    office,
    employeeId,
    joinDate,
    emergencyContact,
    stats,
  } = profileData;

  const handlePasswordSubmit = (data: unknown) => {
    console.log('Password Change:', data);
    setIsPasswordModalOpen(false);
  };

  /* ⬇️ EVERYTHING BELOW IS 100% YOUR ORIGINAL JSX */
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className=" mx-auto space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Profile</h2>
          <p className="text-sm text-gray-600">Manage your personal information</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <ProfileHeader name={name} title={title} department={department} />

              <div className="border-t border-gray-100 my-6" />

              <InfoSection
                title="Contact Information"
                items={[
                  { icon: <Mail className="w-4 h-4 text-gray-400" />, label: 'Email', value: email },
                  { icon: <Phone className="w-4 h-4 text-gray-400" />, label: 'Phone', value: phone },
                  { icon: <MapPin className="w-4 h-4 text-gray-400" />, label: 'Preferred Office', value: office },
                ]}
              />

              <div className="border-t border-gray-100 my-6" />

              <InfoSection
                title="Employment Details"
                items={[
                  { icon: <Building className="w-4 h-4 text-gray-400" />, label: 'Employee ID', value: employeeId },
                  { icon: <Calendar className="w-4 h-4 text-gray-400" />, label: 'Join Date', value: format(new Date(joinDate), 'MMMM d, yyyy') },
                ]}
              />

              <div className="border-t border-gray-100 my-6" />

              <InfoSection
                title="Emergency Contact"
                items={[
                  { icon: <PhoneCall className="w-4 h-4 text-gray-400" />, label: 'Contact Name', value: emergencyContact.name },
                  { icon: <Phone className="w-4 h-4 text-gray-400" />, label: 'Contact Phone', value: emergencyContact.phone },
                ]}
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">This Month</h3>
              <div className="space-y-4">
                <StatCard
                  icon={<div className="w-5 h-5 bg-primary-light rounded-full flex items-center justify-center"><div className="w-2 h-2 bg-primary rounded-full" /></div>}
                  label="Attendance Rate"
                  value={`${stats.attendanceRate}%`}
                  progress={stats.attendanceRate}
                  color="bg-primary"
                />
                <StatCard
                  icon={<Calendar className="w-5 h-5 text-gray-400" />}
                  label="Days Present"
                  value={`${stats.daysPresent} / ${stats.totalDays}`}
                />
                <StatCard
                  icon={<Clock className="w-5 h-5 text-gray-400" />}
                  label="Total Hours"
                  value={`${stats.totalHours}h`}
                />
                <StatCard
                  icon={<TrendingUp className="w-5 h-5 text-primary" />}
                  label="On-time Rate"
                  value={`${stats.onTimeRate}%`}
                />
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Security</h3>
              <button
                onClick={() => setIsPasswordModalOpen(true)}
                className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-700 hover:text-gray-900 bg-gray-50 rounded-lg p-3 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Key className="w-4 h-4 text-gray-400" />
                  Change Password
                </div>
                <span className="text-gray-400">→</span>
              </button>
            </div>
          </div>
        </div>

        <ChangePasswordModal
          isOpen={isPasswordModalOpen}
          onClose={() => setIsPasswordModalOpen(false)}
          onSubmit={handlePasswordSubmit}
        />
      </div>
    </div>
  );
}
