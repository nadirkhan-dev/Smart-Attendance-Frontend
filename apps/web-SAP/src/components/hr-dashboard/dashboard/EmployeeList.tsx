import type { Employee } from '../types/dashboard';
interface Props {
  employees: Employee[];
  title: string;
  subtitle: string;
}

export default function EmployeeList({ employees, title, subtitle }: Props) {
  return (
    <div className="bg-white p-6 rounded-2xl  border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        {title === 'Recent Check-ins' && (
          <a href="#" className="text-sm font-medium text-primary hover:text-primary/80">
            View all
          </a>
        )}
      </div>
      <div className={title === 'Recent Check-ins' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3' : 'space-y-3'}>
        {employees.map((emp) => (
          <div
            key={emp.id}
            className={`flex items-center ${title === 'Recent Check-ins' ? 'p-4  border border-gray-200 rounded-xl gap-3 justify-between' : 'justify-between mt-8'}`}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                <span className="text-xs font-medium text-gray-600">
                  {emp.name.split(' ').map((n) => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{emp.name}</p>
                <p className="text-xs text-gray-500">{emp.department}</p>
              </div>
            </div>
            <span
              className={`text-sm font-medium  px-3 py-1 rounded-full ${
                title.includes('Late') ? 'text-orange-600 bg-orange-100 ' : 'text-primary bg-primary-light'
              }`}
            >
              {emp.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}