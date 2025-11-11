import { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import { getUser } from '../services/auth';

export default function CreatePost() {
  const [form, setForm] = useState({ text: '', image: '' });
  const navigate = useNavigate();
  const user = getUser();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/posts/create', {
        userId: user.id,
        text: form.text,
        image: form.image,
      });
      alert('Post created successfully!');
      navigate('/feed');
    } catch (error) {
      alert('Failed to create post');
    }
  };

  return (
    <Box sx={{ background: '#f4f6f8', minHeight: '100vh', py: 10 }}>
      <Container maxWidth="sm">
        <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom fontWeight={600}>
              Create a Post
            </Typography>
            <form onSubmit={handleSubmit}>
              <TextField
                label="What's on your mind?"
                multiline
                rows={3}
                fullWidth
                margin="normal"
                onChange={(e) => setForm({ ...form, text: e.target.value })}
              />
              <TextField
                label="Image URL (optional)"
                fullWidth
                margin="normal"
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
              <Button
                type="submit"
                variant="contained"
                fullWidth
                sx={{ mt: 2, background: '#1976d2' }}
              >
                Post
              </Button>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
