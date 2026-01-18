import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Stack,
  Chip,
  Avatar,
} from '@mui/material';
import { Code as CodeIcon } from '@mui/icons-material';

export default function RegularPosts({ posts }) {
  if (posts.length === 0) return null;

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
        Recent Articles
      </Typography>
      <Grid container spacing={3}>
        {posts.map((post, index) => (
          <Grid size={{ xs: 12, sm: 6 }} key={post.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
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
                  height: 200,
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
                    background: `linear-gradient(135deg, ${
                      index % 3 === 0
                        ? '#667eea 0%, #764ba2 100%'
                        : index % 3 === 1
                        ? '#f093fb 0%, #f5576c 100%'
                        : '#4facfe 0%, #00f2fe 100%'
                    })`,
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
              <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Stack spacing={2} sx={{ flex: 1 }}>
                  <Chip label={post.category} size="small" sx={{ width: 'fit-content' }} />
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      cursor: 'pointer',
                      '&:hover': { color: 'primary.main' },
                    }}
                  >
                    {post.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', flex: 1 }}>
                    {post.excerpt}
                  </Typography>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}>
                      {post.author.name.charAt(0)}
                    </Avatar>
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="caption" sx={{ fontWeight: 500 }}>
                        {post.author.name}
                      </Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          {new Date(post.date).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                          })}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          • {post.readTime}
                        </Typography>
                      </Stack>
                    </Box>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
