
import { useState } from 'react';
import { useForm, type SubmitHandler, type Resolver } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Calendar, Home, Upload } from 'lucide-react';
import Modal from '../../common/Modal';
import Input from '../../common/Input';
import Button from '../../common/Button';
import type { WFHModalOutput } from '../../../store/employee-dashboard/wfh/wfh.type';

const schema = z
  .object({
    startDate: z.preprocess(
      (value) => (value ? new Date(value as string) : undefined),
      z.date().refine((value) => !!value, { message: 'Start date is required' })
    ),
    endDate: z.preprocess(
      (value) => (value ? new Date(value as string) : undefined),
      z.date().optional()
    ),
    reason: z.string().min(10, 'Reason must be at least 10 characters'),
  })
  .refine((data) => !data.endDate || data.endDate >= data.startDate, {
    message: 'End date cannot be before start date',
    path: ['endDate'],
  });

type FormData = z.infer<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: WFHModalOutput) => void;
}

export default function RequestWFHModal({ isOpen, onClose, onSubmit }: Props) {
  const [attachments, setAttachments] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema) as Resolver<FormData>,
  });

  const handleClose = () => {
    reset();
    setAttachments([]);
    onClose();
  };

  const handleFormSubmit: SubmitHandler<FormData> = (data) => {
    const startStr = data.startDate.toISOString().split('T')[0];
    const endStr = data.endDate ? data.endDate.toISOString().split('T')[0] : startStr;
    const submitData: WFHModalOutput = {
      startDate: startStr,
      endDate: endStr,
      reason: data.reason,
      type: 'FULL_DAY',
    };

    console.log('WFH Request:', { ...submitData, attachments });

    onSubmit(submitData);
    handleClose();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const names = Array.from(files).map((f) => f.name);
      setAttachments((previous) => [...previous, ...names]);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Request Work From Home"
      icon={<Home className="w-5 h-5 text-white" />}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Date(s) <span className="text-red-600">*</span>
          </label>
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="date"
                {...register('startDate', { required: true })}
                className="pl-10"
              />
            </div>
            <span className="text-sm text-gray-500">to</span>
            <div className="relative flex-1">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input type="date" {...register('endDate')} className="pl-10" />
            </div>
          </div>

          {errors.startDate && (
            <p className="mt-1 text-xs text-red-600">{errors.startDate.message}</p>
          )}
          {errors.endDate && (
            <p className="mt-1 text-xs text-red-600">{errors.endDate.message}</p>
          )}

          <p className="mt-1 text-xs text-gray-500">
            Leave end date empty for single-day requests
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Reason <span className="text-red-600">*</span>
          </label>
          <Input
            as="textarea"
            {...register('reason')}
            placeholder="Please provide a brief explanation for your WFH request..."
            rows={3}
          />
          {errors.reason && (
            <p className="mt-1 text-xs text-red-600">{errors.reason.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Attachments (Optional)
          </label>
          <label className="flex flex-col items-center justify-center w-full h-32 px-4 transition bg-gray-50 border-2 border-gray-200 border-dashed rounded-xl cursor-pointer hover:bg-gray-100">
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <Upload className="w-8 h-8 mb-3 text-gray-400" />
              <p className="text-sm text-gray-600">
                Click to upload supporting documents
              </p>
            </div>
            <input type="file" multiple className="hidden" onChange={handleFileChange} />
          </label>
          {attachments.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-2">
              {attachments.map((file, index) => (
                <span key={index} className="text-xs bg-gray-100 px-2 py-1 rounded">
                  {file}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <Button type="button" variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="dark">
            Submit Request
          </Button>
        </div>
      </form>
    </Modal>
  );
}