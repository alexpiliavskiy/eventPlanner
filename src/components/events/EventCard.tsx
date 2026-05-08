'use client';

import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import EditIcon from '@mui/icons-material/EditOutlined';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import EventIcon from '@mui/icons-material/EventOutlined';
import { PriorityChip } from '@/components/ui/PriorityChip/PriorityChip';
import { formatDate } from '@/utils/date.utils';
import type { Event } from '@/types/event.types';

interface Props {
  event: Event;
  onEdit: (event: Event) => void;
  onDelete: (id: string) => void;
}

export function EventCard({ event, onEdit, onDelete }: Props) {
  const handleDelete = () => {
    if (window.confirm(`Delete "${event.title}"?`)) {
      onDelete(event.id);
    }
  };

  return (
    <Card
      variant="outlined"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.2s, border-color 0.2s',
        '&:hover': {
          boxShadow: 3,
          borderColor: 'primary.light',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, pb: 0 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
          <PriorityChip priority={event.priority} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
            <EventIcon sx={{ fontSize: 14 }} />
            <Typography variant="caption">{formatDate(event.date, 'DD MMM, HH:mm')}</Typography>
          </Box>
        </Box>

        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, mb: 0.75, lineHeight: 1.3 }}
        >
          {event.title}
        </Typography>

        {event.description && (
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: 1.5,
            }}
          >
            {event.description}
          </Typography>
        )}
      </CardContent>

      <CardActions sx={{ justifyContent: 'flex-end', pt: 0.5, px: 1.5, pb: 1.5 }}>
        <Tooltip title="Edit">
          <IconButton size="small" onClick={() => onEdit(event)} color="primary">
            <EditIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Tooltip title="Delete">
          <IconButton size="small" onClick={handleDelete} color="error">
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </CardActions>
    </Card>
  );
}