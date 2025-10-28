import { CardSpotlight } from "@/components/card-spotlight";
import { Eye, Target, Trophy } from "lucide-react";

export function CardSpotlightDemo() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">
      <FeatureCard
        icon={<Eye className="h-6 w-6 text-[#00a997]" />}
        title="Vision"
        description="Ensuring fair, transparent access to gas networks for a competitive market environment."
      />
      <FeatureCard
        icon={<Target className="h-6 w-6 text-[#00a997]" />}
        title="Mission"
        description="Monitoring gas market activities to enhance service quality and protect consumer rights."
      />
      <FeatureCard
        icon={<Trophy className="h-6 w-6 text-[#00a997]" />}
        title="Values"
        description="Promoting investments and encouraging competition among market players for sustainable growth."
      />
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <CardSpotlight className="w-full h-full p-6 rounded-2xl border border-[#00a997]/30   transition-transform duration-300 hover:-translate-y-1">
      <div className="relative z-20 flex flex-col gap-3">
        <div className="inline-flex items-center justify-center rounded-full bg-[#00a997]/10 border border-[#00a997]/30 p-2 w-10 h-10">
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        <p className="text-sm text-foreground/80 leading-relaxed">{description}</p>
      </div>
    </CardSpotlight>
  );
}
