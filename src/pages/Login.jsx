import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login, setUser } from '../services/auth';
import { Container, TextField, Button, Typography, Box } from '@mui/material';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await login(form);
      setUser(data.user);
      alert('Login successful!');
      navigate('/feed');
    } catch (error) {
      alert(error.response?.data?.message || 'Login failed!');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Typography variant="h5" gutterBottom>Login</Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Login
        </Button>
      </form>

      {/* ➕ Register Section */}
      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2">Don’t have an account?</Typography>
        <Button
          variant="outlined"
          color="primary"
          sx={{ mt: 1 }}
          onClick={() => navigate('/signup')}
        >
          Register
        </Button>
      </Box>
    </Container>
  );
}
