'use client';

import Box from '@mui/material/Box';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';
import { PRIORITY_OPTIONS } from '@/constants';
import type { Priority } from '@/types/event.types';

const ALL_OPTION = { value: 'ALL' as const, label: 'All' };
const FILTER_OPTIONS = [ALL_OPTION, ...PRIORITY_OPTIONS];

interface Props {
  value: Priority | 'ALL';
  onChange: (value: Priority | 'ALL') => void;
  onClear?: () => void;
}

export function EventFilters({ value, onChange, onClear }: Props) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
        Priority:
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, v) => v && onChange(v)}
        size="small"
      >
        {FILTER_OPTIONS.map(({ value: v, label }) => (
          <ToggleButton
            key={v}
            value={v}
            sx={{ px: 1.5, py: 0.5, textTransform: 'none', fontSize: 13 }}
          >
            {label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      {onClear && value !== 'ALL' && (
        <Button
          size="small"
          variant="text"
          color="inherit"
          onClick={onClear}
          startIcon={<CloseIcon fontSize="small" />}
          sx={{ fontSize: 12, color: 'text.secondary', minWidth: 0 }}
        >
          Clear
        </Button>
      )}
    </Box>
  );
}