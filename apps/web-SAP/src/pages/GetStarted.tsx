import { Sparkles } from 'lucide-react';
import Button from '../components/common/Button';
import FeatureCard from '../components/features/FeatureCard';
import { useRouter } from '@tanstack/react-router';


const GetStarted = () => {
    const router = useRouter();
  
  const features = [
    {
      number: '1',
      title: 'Check In',
      description: 'Check in when you arrive at the office',
    },
    {
      number: '2',
      title: 'Submit Reports',
      description: 'Submit daily reports before checking out',
    },
    {
      number: '3',
      title: 'Request WFH',
      description: 'Request WFH days in advance through the app',
    },
  ];

  return (
    <div className="min-h-screen bg-primary flex flex-col">
      <div className="w-full pt-8 pb-4 px-4">
        <div className="flex justify-center gap-2">
          <div className="h-1 w-32 bg-white rounded-full" />
          <div className="h-1 w-32 bg-white rounded-full" />
          <div className="h-1 w-32 bg-white rounded-full" />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-20">
        <div className="relative mb-10">
          <Sparkles 
            className="absolute -top-2 -right-10 w-10 h-10 text-yellow-400" 
          />
          <Sparkles 
            className="absolute -bottom-6 -left-12 w-8 h-8 text-yellow-400" 
          />
          
          <div className="relative w-44 h-44 bg-primary rounded-full flex items-center justify-center shadow-2xl">
              <img
                alt="Company Logo"
                className="h-20 w-20"
                src="/logo.svg"
              />
          </div>
        </div>
        <h1 className="text-5xl font-bold text-white mb-4">All Set!</h1>
        
        <p className="text-white text-lg mb-16 text-center max-w-2xl">
          You're ready to start checking in and tracking your attendance.
        </p>

        <div className="flex gap-6 mb-14 max-w-5xl w-full px-4">
          {features.map((feature) => (
            <FeatureCard
              key={feature.number}
              number={feature.number}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
        <Button
          variant="outline"
          size="lg"
          type="button"
          className="px-12 py-3 text-base font-medium"
          onClick={() => router.navigate({ to: '/employee-dashboard' })}
        >
          Get Started
        </Button>
      </div>
    </div>
  );
};

export default GetStarted;