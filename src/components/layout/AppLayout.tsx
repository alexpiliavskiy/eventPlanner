import Box from '@mui/material/Box';
import { AppHeader } from './AppHeader';
import { AppSidebar } from './AppSidebar';
import { HEADER_HEIGHT, SIDEBAR_WIDTH } from '@/constants';

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <AppHeader />
      <AppSidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          ml: `${SIDEBAR_WIDTH}px`,
          mt: `${HEADER_HEIGHT}px`,
          p: 3,
          bgcolor: 'background.default',
          minHeight: `calc(100vh - ${HEADER_HEIGHT}px)`,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}