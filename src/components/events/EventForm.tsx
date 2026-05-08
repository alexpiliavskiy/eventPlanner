'use client';

import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import dayjs from 'dayjs';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { eventSchema, type EventFormValues } from '@/utils/validators/event.schema';
import { PRIORITY_OPTIONS } from '@/constants';
import { AppButton } from '@/components/ui/AppButton/AppButton';
import type { Event } from '@/types/event.types';

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: EventFormValues) => Promise<void>;
  editEvent?: Event | null;
  defaultDate?: string | null;
}

export function EventForm({ open, onClose, onSubmit, editEvent, defaultDate }: Props) {
  const isEdit = !!editEvent;

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: '',
      description: '',
      date: dayjs().format('YYYY-MM-DDTHH:mm'),
      priority: 'NORMAL',
    },
  });

  useEffect(() => {
    if (open) {
      reset(
        isEdit
          ? {
              title: editEvent.title,
              description: editEvent.description ?? '',
              date: dayjs(editEvent.date).format('YYYY-MM-DDTHH:mm'),
              priority: editEvent.priority,
            }
          : {
              title: '',
              description: '',
              date: defaultDate
                ? dayjs(defaultDate).format('YYYY-MM-DDTHH:mm')
                : dayjs().format('YYYY-MM-DDTHH:mm'),
              priority: 'NORMAL',
            }
      );
    }
  }, [open, isEdit, editEvent, defaultDate, reset]);

  const handleFormSubmit = async (data: EventFormValues) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 600, pb: 1 }}>
        {isEdit ? 'Edit Event' : 'New Event'}
      </DialogTitle>

      <DialogContent>
        <Box
          component="form"
          id="event-form"
          onSubmit={handleSubmit(handleFormSubmit)}
          sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 0.5 }}
        >
          <TextField
            label="Title"
            fullWidth
            autoFocus
            size="medium"
            {...register('title')}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <TextField
            label="Description"
            fullWidth
            multiline
            rows={3}
            size="medium"
            {...register('description')}
            error={!!errors.description}
            helperText={errors.description?.message}
          />

          <TextField
            label="Date & Time"
            type="datetime-local"
            fullWidth
            size="medium"
            {...register('date')}
            error={!!errors.date}
            helperText={errors.date?.message}
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <FormControl fullWidth size="medium" error={!!errors.priority}>
            <InputLabel>Priority</InputLabel>
            <Controller
              name="priority"
              control={control}
              render={({ field }) => (
                <Select label="Priority" {...field}>
                  {PRIORITY_OPTIONS.map(({ value, label }) => (
                    <MenuItem key={value} value={value}>
                      {label}
                    </MenuItem>
                  ))}
                </Select>
              )}
            />
            {errors.priority && (
              <FormHelperText>{errors.priority.message}</FormHelperText>
            )}
          </FormControl>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button onClick={onClose} variant="text" color="inherit">
          Cancel
        </Button>
        <AppButton
          type="submit"
          form="event-form"
          variant="contained"
          loading={isSubmitting}
        >
          {isEdit ? 'Save Changes' : 'Create Event'}
        </AppButton>
      </DialogActions>
    </Dialog>
  );
}