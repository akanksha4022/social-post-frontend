import { useEffect, useState } from 'react';
import { Container, Typography, Button, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import PostCard from '../components/PostCard';
import { getUser } from '../services/auth';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const user = getUser();

  const fetchPosts = async () => {
    const res = await API.get('/posts/feed');
    setPosts(res.data);
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  if (!user) {
    return (
      <Container sx={{ mt: 10, textAlign: 'center' }}>
        <Typography variant="h6">Please log in to view posts.</Typography>
        <Button onClick={() => navigate('/')} sx={{ mt: 2 }} variant="contained">
          Go to Login
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ background: '#f4f6f8', minHeight: '100vh', py: 5 }}>
      <Container maxWidth="sm">
        <Typography variant="h5" fontWeight={600} sx={{ mb: 3 }}>
          Public Feed
        </Typography>
        <Button
          onClick={() => navigate('/create')}
          variant="contained"
          sx={{ mb: 3, background: '#1976d2' }}
        >
          + Create New Post
        </Button>

        {posts.length === 0 ? (
          <Typography color="text.secondary">No posts yet. Create one!</Typography>
        ) : (
          posts.map((post) => (
            <PostCard key={post._id} post={post} refresh={fetchPosts} />
          ))
        )}
      </Container>
    </Box>
  );
}
