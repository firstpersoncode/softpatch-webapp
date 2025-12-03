import {
  Box,
  Typography,
  Card,
  CardContent,
  Stack,
  Chip,
  Avatar,
} from '@mui/material';
import { Code as CodeIcon, AccessTime as TimeIcon } from '@mui/icons-material';

export default function FeaturedPosts({ posts }) {
  if (posts.length === 0) return null;

  return (
    <Box sx={{ mb: 6 }}>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Featured Articles
      </Typography>
      <Stack spacing={3}>
        {posts.map((post) => (
          <Card
            key={post.id}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              overflow: 'hidden',
              boxShadow: 'none',
              border: '1px solid',
              borderColor: 'divider',
              transition: 'all 0.3s',
              '&:hover': {
                boxShadow: 4,
                transform: 'translateY(-4px)',
              },
            }}
          >
            <Box
              sx={{
                width: { xs: '100%', sm: 240 },
                height: { xs: 200, sm: 'auto' },
                minHeight: { sm: 200 },
                bgcolor: 'grey.200',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  opacity: 0.8,
                }}
              />
              <CodeIcon
                sx={{
                  fontSize: 60,
                  color: 'white',
                  position: 'relative',
                  zIndex: 1,
                }}
              />
            </Box>
            <CardContent sx={{ flex: 1, p: 3 }}>
              <Stack spacing={2}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Chip label={post.category} size="small" color="primary" />
                  <Chip
                    label="Featured"
                    size="small"
                    sx={{ bgcolor: 'warning.main', color: 'white' }}
                  />
                </Stack>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 700,
                    cursor: 'pointer',
                    '&:hover': { color: 'primary.main' },
                  }}
                >
                  {post.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {post.excerpt}
                </Typography>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  sx={{ mt: 'auto' }}
                >
                  <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                    {post.author.name.charAt(0)}
                  </Avatar>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {post.author.name}
                    </Typography>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        {new Date(post.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        •
                      </Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <TimeIcon sx={{ fontSize: 14, color: 'text.secondary' }} />
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {post.readTime}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}
