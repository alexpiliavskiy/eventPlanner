'use client';

import { useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { APP_ROUTES, HEADER_HEIGHT, SIDEBAR_WIDTH } from '@/constants';

export function AppHeader() {
  const { data: session } = useSession();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const userName = session?.user?.name ?? session?.user?.email ?? '';
  const userEmail = session?.user?.email ?? '';
  const avatarLetter = userName[0]?.toUpperCase() ?? '?';

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: 'background.paper',
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: (t) => t.zIndex.drawer + 1,
        height: HEADER_HEIGHT,
      }}
    >
      <Toolbar sx={{ height: HEADER_HEIGHT, minHeight: `${HEADER_HEIGHT}px !important` }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, width: SIDEBAR_WIDTH - 24 }}>
          <CalendarMonthIcon sx={{ color: 'primary.main' }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Event Planner
          </Typography>
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <IconButton
          onClick={(e) => setAnchorEl(e.currentTarget)}
          size="small"
          aria-label="Open user menu"
        >
          <Avatar
            src={session?.user?.image ?? undefined}
            sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: 14 }}
          >
            {avatarLetter}
          </Avatar>
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          slotProps={{ paper: { sx: { mt: 0.5, minWidth: 200 } } }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>
              {userName}
            </Typography>
            {userEmail && userName !== userEmail && (
              <Typography variant="caption" color="text.secondary">
                {userEmail}
              </Typography>
            )}
          </Box>
          <Divider />
          <MenuItem
            onClick={() => {
              setAnchorEl(null);
              signOut({ callbackUrl: APP_ROUTES.LOGIN });
            }}
            sx={{ color: 'error.main' }}
          >
            Sign out
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}