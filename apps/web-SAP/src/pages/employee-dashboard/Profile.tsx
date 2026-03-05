import { useState, useEffect } from "react";
import { format } from "date-fns";
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  Building,
  PhoneCall,
  Clock,
  TrendingUp,
  Key,
  Check,
  X,
} from "lucide-react";
import StatCard from "../../components/employee-dashboard/profile/StatCard";
import ProfileHeader from "../../components/employee-dashboard/profile/ProfileHeader";
import InfoSection from "../../components/employee-dashboard/profile/InfoCard";
import ChangePasswordModal from "../../components/employee-dashboard/profile/ChangePasswordModal";
import {
  useProfileQuery,
  useUpdateProfileMutation,
} from "../../store/employee-dashboard/profile/profile.store";
import toast from "react-hot-toast";

export default function Profile() {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const { data, isLoading } = useProfileQuery();
  const updateMutation = useUpdateProfileMutation();

  const [form, setForm] = useState({
    name: "",
    contact: "",
  });

  const stats = {
    attendanceRate: data?.monthlyStats?.attendanceRate ?? 0,
    daysPresent: data?.monthlyStats?.daysPresent ?? 0,
    workingDays: data?.monthlyStats?.workingDays ?? 0,
    totalHours: data?.monthlyStats?.totalHours ?? 0,
    onTimePercentage: data?.monthlyStats?.onTimePercentage ?? 0,
  };


  useEffect(() => {
    if (data) {
      setForm({
        name: data.name,
        contact: data.contact,
      });
    }
  }, [data]);

  if (isLoading || !data) return null;

  const handleSave = async () => {
    try {
      await updateMutation.mutateAsync({
        name: form.name,
        contact: form.contact,
      });
      setIsEditing(false);
      toast.success("Profile updated");
    } catch {
      toast.error("Update failed");
    }
  };

  const handleCancel = () => {
    setForm({ name: data.name, contact: data.contact });
    setIsEditing(false);
  };

  const handlePasswordSubmit = () => {
    toast.success("Password changed");
    setIsPasswordModalOpen(false);
  };


  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto space-y-6 max-w-7xl">
        {/* HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Profile</h2>
            <p className="text-sm text-gray-600">
              Manage your personal information
            </p>
          </div>

          {isEditing && (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                <Check className="w-4 h-4" />
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
                Cancel
              </button>
            </div>
          )}
        </div>

        {/* CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* LEFT */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
              <ProfileHeader
                name={
                  isEditing ? (
                    <input
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full sm:w-auto text-lg font-semibold bg-transparent border-b border-gray-300 focus:outline-none"
                    />
                  ) : (
                    data.name
                  )
                }
                title={data.role}
                department={data.department}
                isEditing={isEditing}
                onEditClick={() => setIsEditing(true)}
              />

              <div className="border-t border-gray-100 my-6" />

              <InfoSection
                title="Contact Information"
                items={[
                  {
                    icon: <Mail className="w-4 h-4 text-gray-400" />,
                    label: 'Email',
                    value: data.email,
                  },
                  {
                    icon: <Phone className="w-4 h-4 text-gray-400" />,
                    label: 'Phone',
                    value: isEditing ? (
                      <input
                        value={form.contact}
                        onChange={(e) =>
                          setForm({ ...form, contact: e.target.value })
                        }
                        className="w-full sm:w-auto bg-transparent border-b border-gray-300 focus:outline-none"
                      />
                    ) : (
                      data.contact
                    ),
                  },
                  {
                    icon: <MapPin className="w-4 h-4 text-gray-400" />,
                    label: 'Preferred Office',
                    value: data.department,
                  },
                ]}
              />

              <div className="border-t border-gray-100 my-6" />

              <InfoSection
                title="Employment Details"
                items={[
                  {
                    icon: <Building className="w-4 h-4 text-gray-400" />,
                    label: 'Employee ID',
                    value: data.id,
                  },
                  {
                    icon: <Calendar className="w-4 h-4 text-gray-400" />,
                    label: 'Join Date',
                    value: format(
                      new Date(data.createdAt),
                      'MMMM d, yyyy'
                    ),
                  },
                ]}
              />

              <div className="border-t border-gray-100 my-6" />

              <InfoSection
                title="Emergency Contact"
                items={[
                  {
                    icon: <PhoneCall className="w-4 h-4 text-gray-400" />,
                    label: 'Contact Name',
                    value: '—',
                  },
                  {
                    icon: <Phone className="w-4 h-4 text-gray-400" />,
                    label: 'Contact Phone',
                    value: '—',
                  },
                ]}
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                This Month
              </h3>

              <div className="space-y-4">
                <StatCard
                  icon={
                    <div className="w-5 h-5 bg-primary-light rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </div>
                  }
                  label="Attendance Rate"
                  value={`${stats.attendanceRate}%`}
                  progress={stats.attendanceRate}
                  color="bg-primary"
                />

                <StatCard
                  icon={<Calendar className="w-5 h-5 text-gray-400" />}
                  label="Days Present"
                  value={`${stats.daysPresent} / ${stats.workingDays}`}
                />

                <StatCard
                  icon={<Clock className="w-5 h-5 text-gray-400" />}
                  label="Total Hours"
                  value={`${stats.totalHours}h`}
                />

                <StatCard
                  icon={<TrendingUp className="w-5 h-5 text-primary" />}
                  label="On-time Rate"
                  value={`${stats.onTimePercentage}%`}
                />
              </div>

            </div>

            <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-gray-100">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Security
              </h3>

              <button
                onClick={() => setIsPasswordModalOpen(true)}
                className="flex items-center justify-between w-full text-left text-sm font-medium text-gray-700 hover:text-gray-900 bg-gray-50 rounded-lg p-3"
              >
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
