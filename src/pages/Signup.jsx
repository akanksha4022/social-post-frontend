import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup, setUser } from '../services/auth';
import { Container, TextField, Button, Typography } from '@mui/material';

export default function Signup() {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await signup(form);
      setUser(data.user);
      alert('Signup successful!');
      navigate('/feed');
    } catch (error) {
      alert(error.response?.data?.message || 'Signup failed!');
    }
  };

  return (
    <Container maxWidth="xs" sx={{ mt: 10 }}>
      <Typography variant="h5" gutterBottom>Sign Up</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Username" fullWidth margin="normal" 
          onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <TextField label="Email" fullWidth margin="normal" 
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <TextField label="Password" type="password" fullWidth margin="normal" 
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
          Sign Up
        </Button>
      </form>
    </Container>
  );
}
