import {
  Card,
  CardContent,
  Grid,
  Box,
  Stack,
  Typography,
  Chip,
  Avatar,
  Button,
} from '@mui/material';
import { Business as BusinessIcon } from '@mui/icons-material';

export default function CaseStudyCard({ study, index }) {
  return (
    <Card
      sx={{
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
      <Grid container>
        {/* Image Section */}
        <Grid size={{ xs: 12, md: 5 }}>
          <Box
            sx={{
              height: { xs: 250, md: '100%' },
              minHeight: { md: 400 },
              bgcolor: 'grey.200',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Placeholder gradient */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(135deg, ${
                  index % 2 === 0
                    ? '#667eea 0%, #764ba2 100%'
                    : '#f093fb 0%, #f5576c 100%'
                })`,
                opacity: 0.8,
              }}
            />
            <BusinessIcon
              sx={{
                fontSize: 80,
                color: 'white',
                position: 'relative',
                zIndex: 1,
              }}
            />
          </Box>
        </Grid>

        {/* Content Section */}
        <Grid size={{ xs: 12, md: 7 }}>
          <CardContent sx={{ p: { xs: 3, md: 4 }, height: '100%' }}>
            <Stack spacing={3} sx={{ height: '100%' }}>
              {/* Header */}
              <Box>
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ mb: 2, flexWrap: 'wrap', gap: 0.5 }}
                >
                  {study.tags.map((tag) => (
                    <Chip key={tag} label={tag} size="small" />
                  ))}
                </Stack>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: '1.5rem', md: '2rem' },
                    fontWeight: 700,
                    mb: 1,
                  }}
                >
                  {study.title}
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{ color: 'text.secondary', mb: 2 }}
                >
                  {study.company} • {study.industry}
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ color: 'text.secondary', lineHeight: 1.7 }}
                >
                  {study.excerpt}
                </Typography>
              </Box>

              {/* Results */}
              <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                  {study.results.map((result, idx) => (
                    <Grid size={{ xs: 12, sm: 4 }} key={idx}>
                      <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center"
                        sx={{
                          p: 2,
                          bgcolor: 'grey.50',
                          borderRadius: 1,
                        }}
                      >
                        <Box sx={{ color: 'primary.main' }}>{result.icon}</Box>
                        <Box>
                          <Typography
                            variant="h5"
                            sx={{
                              fontWeight: 700,
                              color: 'primary.main',
                            }}
                          >
                            {result.value}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{ color: 'text.secondary' }}
                          >
                            {result.metric}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Testimonial */}
              <Box
                sx={{
                  bgcolor: 'grey.50',
                  p: 3,
                  borderRadius: 2,
                  borderLeft: '4px solid',
                  borderColor: 'primary.main',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontStyle: 'italic',
                    mb: 2,
                    color: 'text.secondary',
                    lineHeight: 1.7,
                  }}
                >
                  &ldquo;{study.testimonial.quote}&rdquo;
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: 'primary.main',
                    }}
                  >
                    {study.testimonial.author.charAt(0)}
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      {study.testimonial.author}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{ color: 'text.secondary' }}
                    >
                      {study.testimonial.role}
                    </Typography>
                  </Box>
                </Stack>
              </Box>

              {/* CTA */}
              <Box>
                <Button
                  variant="outlined"
                  size="large"
                  fullWidth
                  sx={{ textTransform: 'none' }}
                >
                  Read Full Case Study
                </Button>
              </Box>
            </Stack>
          </CardContent>
        </Grid>
      </Grid>
    </Card>
  );
}
