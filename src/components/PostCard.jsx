import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  TextField,
  Button,
  Divider,
  Avatar,
  Box,
} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import { useState } from 'react';
import API from '../services/api';
import { getUser } from '../services/auth';

export default function PostCard({ post, refresh }) {
  const user = getUser();
  const [comment, setComment] = useState('');
  const [liked, setLiked] = useState(post.likes.includes(user.username));

  const handleLike = async () => {
    try {
      await API.post('/posts/like', { postId: post._id, username: user.username });
      setLiked(!liked);
      refresh();
    } catch (error) {
      console.error(error);
    }
  };

  const handleComment = async () => {
    if (!comment.trim()) return;
    await API.post('/posts/comment', { postId: post._id, username: user.username, text: comment });
    setComment('');
    refresh();
  };

  return (
    <Card
      sx={{
        mb: 3,
        borderRadius: 3,
        boxShadow: 3,
        background: '#fff',
        overflow: 'hidden',
      }}
    >
      {/* 🧍 Post Header (Username + Avatar) */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          px: 2,
          pt: 2,
        }}
      >
        <Avatar sx={{ bgcolor: '#1976d2', color: '#fff' }}>
          {post.username?.[0]?.toUpperCase()}
        </Avatar>
        <Typography variant="subtitle1" fontWeight={600}>
          {post.username}
        </Typography>
      </Box>

      {/* 📝 Post Content */}
      <CardContent sx={{ pb: 0 }}>
        {post.text && (
          <Typography variant="body1" sx={{ mt: 1.5, mb: 1 }}>
            {post.text}
          </Typography>
        )}
        {post.image && (
          <img
            src={post.image}
            alt="post"
            style={{
              width: '100%',
              borderRadius: 8,
              marginTop: 8,
              objectFit: 'cover',
            }}
          />
        )}
      </CardContent>

      {/* ❤️ Like + 💬 Comment Buttons */}
      <CardActions disableSpacing sx={{ px: 2 }}>
        <IconButton onClick={handleLike}>
          <FavoriteIcon color={liked ? 'error' : 'action'} />
        </IconButton>
        <Typography>{post.likes.length}</Typography>
        <IconButton>
          <ChatBubbleOutlineIcon color="action" />
        </IconButton>
        <Typography>{post.comments.length}</Typography>
      </CardActions>

      <Divider />

      {/* 💬 Comments Section */}
      <CardContent sx={{ pt: 0 }}>
        <Typography variant="subtitle2" sx={{ mb: 1, color: 'text.secondary' }}>
          Comments
        </Typography>

        {post.comments.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            No comments yet. Be the first to comment!
          </Typography>
        )}

        {post.comments.map((c, i) => (
          <Box
            key={i}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              mb: 1,
            }}
          >
            <Avatar
              sx={{
                bgcolor: '#90caf9',
                color: '#0d47a1',
                width: 30,
                height: 30,
                fontSize: 14,
              }}
            >
              {c.username?.[0]?.toUpperCase()}
            </Avatar>
            <Box>
              <Typography variant="body2">
                <strong>{c.username}</strong> {c.text}
              </Typography>
            </Box>
          </Box>
        ))}

        {/* ✍️ Add Comment Input */}
        <TextField
          size="small"
          fullWidth
          placeholder="Add a comment..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          sx={{ mt: 1 }}
        />
        <Button
          onClick={handleComment}
          variant="outlined"
          size="small"
          sx={{ mt: 1, textTransform: 'none' }}
        >
          Comment
        </Button>
      </CardContent>
    </Card>
  );
}
