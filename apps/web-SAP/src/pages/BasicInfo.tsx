import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import { useRouter } from '@tanstack/react-router';
import {
  UserIcon,
  HashIcon,
  BuildingIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from '../components/icons/Icons';

const schema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  employeeId: z.string().regex(/^EMP-\d+$/, 'Must be format: EMP-001'),
  department: z.string().min(1, 'Department is required'),
});

type FormData = z.infer<typeof schema>;

const BasicInfo = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  });

  const onSubmit = (data: FormData) => {
    console.log('Basic Info:', data);
    // router.navigate({ to: '/next-step' });
  };

return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="w-full pt-16 pb-4 px-4">
        <div className="flex justify-center gap-2">
          <div className="h-1 w-28 bg-primary rounded-full" />
          <div className="h-1 w-28 bg-primary rounded-full" />
          <div className="h-1 w-28 bg-gray-300 rounded-full" />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-20">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-semibold text-gray-900 mb-2">Basic Information</h1>
          <p className="text-gray-500">Let's set up your profile</p>
        </div>

        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <Input
                  label="Full Name"
                  placeholder="Abdullah Khan"
                  iconLeft={<UserIcon />}
                  {...register('fullName')}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-600">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <Input
                  label="Employee ID"
                  placeholder="EMP-001"
                  iconLeft={<HashIcon />}
                  {...register('employeeId')}
                />
                {errors.employeeId && (
                  <p className="mt-1 text-xs text-red-600">{errors.employeeId.message}</p>
                )}
              </div>

              <div>
                <Input
                  label="Department"
                  placeholder=""
                  iconLeft={<BuildingIcon />}
                  {...register('department')}
                />
                {errors.department && (
                  <p className="mt-1 text-xs text-red-600">{errors.department.message}</p>
                )}
              </div>
            </form>
          </div>

          <div className="flex gap-4 mt-6">
            <Button
              variant="secondary"
              size="md"
              type="button"
              onClick={() => router.navigate({ to: '/' })}
            >
              <ArrowLeftIcon />
              Back
            </Button>
            <Button
              variant="primary"
              size="md"
              type="submit"
              className="flex-1"
              onClick={handleSubmit(onSubmit)}
            >
              Continue
              <ArrowRightIcon />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasicInfo;