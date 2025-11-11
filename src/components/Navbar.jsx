import { AppBar, Toolbar, Typography, Button, Avatar, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { logout, getUser } from '../services/auth';

export default function Navbar() {
  const navigate = useNavigate();
  const user = getUser();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="sticky" elevation={3} sx={{ background: '#1976d2' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, cursor: 'pointer' }}
          onClick={() => navigate('/feed')}
        >
          Social Post
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          {user && (
            <>
              <Avatar sx={{ bgcolor: '#fff', color: '#1976d2', fontWeight: 600 }}>
                {user.username[0]?.toUpperCase()}
              </Avatar>
              <Typography sx={{ fontWeight: 500 }}>{user.username}</Typography>
              <Button
                variant="outlined"
                color="inherit"
                onClick={handleLogout}
                sx={{ borderColor: '#fff', color: '#fff' }}
              >
                Logout
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
