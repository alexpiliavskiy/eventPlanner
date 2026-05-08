import Chip from '@mui/material/Chip';
import { PRIORITY_CONFIG } from '@/constants';
import type { Priority } from '@/types/event.types';

interface Props {
  priority: Priority;
  size?: 'small' | 'medium';
}

export function PriorityChip({ priority, size = 'small' }: Props) {
  const config = PRIORITY_CONFIG[priority];

  return (
    <Chip
      label={config.label}
      color={config.color}
      size={size}
      variant="outlined"
    />
  );
}