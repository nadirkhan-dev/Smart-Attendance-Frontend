import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { FileText } from 'lucide-react';
import Modal from '../../common/Modal';
import Input from '../../common/Input';
import Button from '../../common/Button';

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

  const handleClose = () => {
    reset();
    onClose();
  };

  const handleFormSubmit = (data: FormData) => {
    onSubmit(data);
    handleClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Submit Daily Report"
      icon={<FileText className="w-5 h-5 text-white" />}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-5">
        {/* WORK DONE */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What did you work on today? <span className="text-red-600">*</span>
          </label>

          <Input
            as="textarea"
            {...register('workDone')}
            placeholder="Summarize your accomplishments and tasks completed today..."
            rows={4}
            className="text-sm"
          />

          {errors.workDone && (
            <p className="mt-1 text-xs text-red-600">
              {errors.workDone.message}
            </p>
          )}
        </div>

        {/* BLOCKERS */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Blockers (Optional)
          </label>

          <Input
            as="textarea"
            {...register('blockers')}
            placeholder="Any challenges or blockers you encountered?"
            rows={3}
            className="text-sm"
          />
        </div>

        {/* FOOTER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4">
          <button
            type="button"
            onClick={handleClose}
            className="text-sm text-gray-600 hover:text-gray-800 underline text-left"
          >
            Remind me later
          </button>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                onSkip();
                handleClose();
              }}
              className="w-full sm:w-auto"
            >
              Skip & Check out
            </Button>

            <Button
              type="submit"
              variant="dark"
              className="w-full sm:w-auto"
            >
              Submit Report
            </Button>
          </div>
        </div>
      </form>

    </Modal>
  );
}