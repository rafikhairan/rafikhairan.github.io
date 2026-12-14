import { Badge } from '@/components/ui/badge';
import TechIcon from '@/components/TechIcon';

export default function TechBadge({ name }: { name: string }) {
  return (
    <Badge variant="secondary" className="gap-1.5 px-3 py-1 text-sm [&>svg]:size-3.5">
      <TechIcon name={name} />
      {name}
    </Badge>
  );
}
