import { AlertCircle } from 'lucide-react';

interface Props {
  feedback: string;
  type: 'approved' | 'rejected';
}

export default function HRFeedback({ feedback, type }: Props) {
  const bgColor = type === 'approved' ? 'bg-teal-50' : 'bg-red-50';
  const textColor = type === 'approved' ? 'text-teal-700' : 'text-red-700';
  const iconColor = type === 'approved' ? 'text-teal-600' : 'text-red-600';
  const borderColor = type === 'approved' ? 'border-dark' : 'border-red-600';

  return (
    <div className={`mt-3 p-4 rounded-2xl ${bgColor} ${borderColor} border `}>
      <div className="flex items-center gap-2 text-sm font-medium mb-1">
       <AlertCircle className={`w-4 h-4 ${iconColor}`} />
        <span className={textColor}>HR Feedback</span>
      </div>
      <p className={`text-sm ${textColor}`}>{feedback}</p>
    </div>
  );
}