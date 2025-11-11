

interface FeatureCardProps {
  number: string;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ number, title, description }) => {
  return (
    <div className="flex-1 bg-primary-dark backdrop-blur-sm border border-dark rounded-2xl p-8 text-center shadow-lg">
      <div className="w-14 h-14 bg-primary-dark rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-md">
        <span className="text-white text-2xl font-medium">{number}</span>
      </div>
      <h3 className="text-white font-medium text-xl mb-3">{title}</h3>
      <p className="text-white/90 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;