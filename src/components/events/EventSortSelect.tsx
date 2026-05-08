'use client';

import Box from '@mui/material/Box';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import {EventSort} from "@/types/event.types";

interface SortOption {
  field: EventSort['field'];
  direction: EventSort['direction'];
  label: string;
}

const SORT_OPTIONS: SortOption[] = [
  { field: 'date', direction: 'asc', label: 'Date: Earliest first' },
  { field: 'date', direction: 'desc', label: 'Date: Latest first' },
  { field: 'priority', direction: 'desc', label: 'Priority: High → Low' },
  { field: 'priority', direction: 'asc', label: 'Priority: Low → High' },
  { field: 'createdAt', direction: 'desc', label: 'Created: Newest' },
  { field: 'createdAt', direction: 'asc', label: 'Created: Oldest' },
];

const toKey = (o: SortOption) => `${o.field}:${o.direction}`;

interface Props {
  value: EventSort;
  onChange: (sort: EventSort) => void;
}

export function EventSortSelect({ value, onChange }: Props) {
  const currentKey = `${value.field}:${value.direction}`;

  const handleChange = (e: SelectChangeEvent<string>) => {
    const option = SORT_OPTIONS.find((o) => toKey(o) === e.target.value);
    if (option) onChange({ field: option.field, direction: option.direction });
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
        Sort:
      </Typography>
      <Select
        value={currentKey}
        onChange={handleChange}
        size="small"
        sx={{ minWidth: 190, fontSize: 13 }}
      >
        {SORT_OPTIONS.map((opt) => (
          <MenuItem key={toKey(opt)} value={toKey(opt)} sx={{ fontSize: 13 }}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
}