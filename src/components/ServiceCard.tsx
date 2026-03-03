import * as Icons from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
  title: string;
  description: string;
  iconName: string;
  className?: string;
}

export default function ServiceCard({ title, description, iconName, className }: ServiceCardProps) {
  // Dynamically get icon from Lucide
  const LucideIcon = (Icons as any)[iconName] || Icons.HelpCircle;

  return (
    <Card className={cn(
      "group hover:shadow-2xl transition-all duration-500 border-none bg-white rounded-2xl overflow-hidden",
      className
    )}>
      <CardContent className="p-8">
        <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-500">
          <LucideIcon size={32} className="text-primary group-hover:text-white transition-colors duration-500" />
        </div>
        <h3 className="text-2xl font-headline font-bold mb-3 text-primary group-hover:text-secondary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">
          {description}
        </p>
      </CardContent>
    </Card>
  );
}