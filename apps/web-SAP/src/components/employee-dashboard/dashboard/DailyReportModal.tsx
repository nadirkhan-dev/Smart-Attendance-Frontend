import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FileText, X } from 'lucide-react';
import Button from '../../common/Button';
import Input from '../../common/Input';

const schema = z.object({
  workDone: z.string().min(10, 'Please summarize your work (min 10 chars)'),
  blockers: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FormData) => void;
  onSkip: () => void;
}

export default function DailyReportModal({ isOpen, onClose, onSubmit, onSkip }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  if (!isOpen) return null;

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFormSubmit = (data: FormData) => {
    onSubmit(data);
    handleClose();
  };

  const handleSkip = () => {
    onSkip();
    handleClose();
  };

  return (
    <div className="fixed inset-0  bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop:blur-md bg-white/40">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg border border-gray-200">
        <div className="flex items-center justify-between p-6 ">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-semibold">Submit Daily Report</h2>
          </div>
          <button 
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <form onSubmit={handleSubmit(handleFormSubmit)} className="px-6 py-4 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What did you work on today? <span className="text-red-600">*</span>
            </label>
            <Input
            as='textarea'
              {...register('workDone')}
              placeholder="Summarize your accomplishments and tasks completed today..."
              rows={4}
            />
            {errors.workDone && (
              <p className="mt-1 text-xs text-red-600">{errors.workDone.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blockers (Optional)
            </label>
            <Input
            as='textarea'
              {...register('blockers')}
              placeholder="Any challenges or blockers you encountered?"
              rows={3}
            />
          </div>
          <div className="flex items-center justify-between pt-4">
            <button
              type="button"
              onClick={handleSkip}
              className="text-sm text-gray-600 hover:text-gray-800 underline"
            >
              Remind me later
            </button>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="secondary"
                size="md"
                onClick={handleSkip}
              >
                Skip
              </Button>
              <Button
                type="submit"
                variant="dark"
                size="md"
                className="px-6"
              >
                Submit Report
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}