'use client';

import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import EventIcon from '@mui/icons-material/Event';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { APP_ROUTES, SIDEBAR_WIDTH, HEADER_HEIGHT } from '@/constants';

const NAV_ITEMS = [
  { label: 'Events', icon: <EventIcon fontSize="small" />, href: APP_ROUTES.EVENTS },
  { label: 'Calendar', icon: <CalendarMonthIcon fontSize="small" />, href: APP_ROUTES.CALENDAR },
] as const;

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Box
      component="nav"
      sx={{
        width: SIDEBAR_WIDTH,
        flexShrink: 0,
        bgcolor: 'background.paper',
        borderRight: '1px solid',
        borderColor: 'divider',
        position: 'fixed',
        top: HEADER_HEIGHT,
        left: 0,
        height: `calc(100vh - ${HEADER_HEIGHT}px)`,
        overflowY: 'auto',
        pt: 1,
      }}
    >
      <List dense disablePadding>
        {NAV_ITEMS.map(({ label, icon, href }) => {
          const isActive = pathname === href;
          return (
            <ListItemButton
              key={href}
              component={Link}
              href={href}
              selected={isActive}
              sx={{
                mx: 1,
                mb: 0.5,
                borderRadius: 1.5,
                '&.Mui-selected': {
                  bgcolor: 'action.selected',
                  '& .MuiListItemIcon-root': { color: 'primary.main' },
                  '& .MuiListItemText-primary': { color: 'primary.main', fontWeight: 600 },
                },
                '&:hover': { bgcolor: 'action.hover' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: isActive ? 'primary.main' : 'text.secondary' }}>
                {icon}
              </ListItemIcon>
              <ListItemText
                primary={label}
                slotProps={{
                  primary: {
                    variant: 'body2',
                    sx: { fontWeight: isActive ? 600 : 400 },
                  },
                }}
              />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}