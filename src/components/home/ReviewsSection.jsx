import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  Chip,
  Rating,
} from '@mui/material';

export default function ReviewsSection() {
  const reviews = [
    {
      name: 'Sarah Chen',
      role: 'Senior Frontend Developer',
      company: 'TechCorp',
      avatar: '👩‍💻',
      rating: 5,
      review:
        'The skill verification process gave me confidence in showcasing my abilities. I got hired within 2 weeks of completing my assessments!',
      type: 'candidate',
    },
    {
      name: 'Michael Rodriguez',
      role: 'CTO',
      company: 'StartupXYZ',
      avatar: '👨‍💼',
      rating: 5,
      review:
        'We reduced our hiring time by 60% and found higher quality candidates. The automated screening is incredibly accurate.',
      type: 'recruiter',
    },
    {
      name: 'Emily Johnson',
      role: 'Full Stack Engineer',
      company: 'DevStudio',
      avatar: '👩‍🔬',
      rating: 5,
      review:
        'Finally, a platform that understands developers! The assessments are practical and the job matching is spot-on.',
      type: 'candidate',
    },
    {
      name: 'David Park',
      role: 'HR Director',
      company: 'CloudFirst',
      avatar: '👨‍🏫',
      rating: 5,
      review:
        'The anti-cheating measures give us confidence in candidate abilities. Best hiring platform we&apos;ve used.',
      type: 'recruiter',
    },
  ];

  return (
    <Box sx={{ py: 8, bgcolor: '#f7fafc' }}>
      <Container maxWidth='lg'>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant='h3'
            sx={{
              fontWeight: 700,
              color: '#2d3748',
              mb: 3,
            }}
          >
            What Our Community Says
          </Typography>

          <Typography
            variant='h6'
            sx={{
              color: '#4a5568',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            Join thousands of satisfied professionals and companies who have
            transformed their hiring experience.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {reviews.map((review, index) => (
            <Grid size={{ xs: 12, md: 6 }} key={index}>
              <Card
                sx={{
                  p: 4,
                  height: '100%',
                  bgcolor: 'white',
                  borderRadius: 4,
                  boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
                  border: `2px solid ${
                    review.type === 'candidate' ? '#ff6b6b20' : '#4ecdc420'
                  }`,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
                    borderColor:
                      review.type === 'candidate' ? 'secondary.main' : 'primary.main',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Avatar
                    sx={{
                      width: 50,
                      height: 50,
                      mr: 2,
                      bgcolor:
                        review.type === 'candidate' ? 'secondary.main' : 'primary.main',
                      fontSize: '1.5rem',
                    }}
                  >
                    {review.avatar}
                  </Avatar>

                  <Box>
                    <Typography
                      variant='h6'
                      sx={{
                        fontWeight: 600,
                        color: '#2d3748',
                        mb: 0.5,
                      }}
                    >
                      {review.name}
                    </Typography>

                    <Typography
                      variant='body2'
                      sx={{
                        color: '#4a5568',
                      }}
                    >
                      {review.role} at {review.company}
                    </Typography>
                  </Box>

                  <Box sx={{ ml: 'auto' }}>
                    <Chip
                      label={
                        review.type === 'candidate' ? 'Job Seeker' : 'Recruiter'
                      }
                      size='small'
                      sx={{
                        bgcolor:
                          review.type === 'candidate'
                            ? '#ff6b6b20'
                            : '#4ecdc420',
                        color:
                          review.type === 'candidate' ? 'secondary.main' : 'primary.main',
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                </Box>

                <Rating
                  value={review.rating}
                  readOnly
                  sx={{
                    mb: 2,
                    '& .MuiRating-iconFilled': {
                      color: '#ffd700',
                    },
                  }}
                />

                <Typography
                  variant='body1'
                  sx={{
                    color: '#4a5568',
                    lineHeight: 1.6,
                    fontStyle: 'italic',
                  }}
                >
                  &ldquo;{review.review}&rdquo;
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Overall Rating Summary */}
        <Box
          sx={{
            mt: 8,
            textAlign: 'center',
            p: 4,
            bgcolor: 'white',
            borderRadius: 4,
            boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
          }}
        >
          <Typography
            variant='h4'
            sx={{
              fontWeight: 700,
              color: '#2d3748',
              mb: 2,
            }}
          >
            4.9/5 Average Rating
          </Typography>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'center',
              gap: 2,
              my: 4,
            }}
          >
            <Box sx={{ textAlign: 'center', flex: 1 }}>
              <Typography
                variant='h5'
                sx={{ fontWeight: 700, color: 'secondary.main' }}
              >
                2,500+
              </Typography>
              <Typography variant='body1' sx={{ color: '#4a5568' }}>
                Job Seekers
              </Typography>
            </Box>

            <Box sx={{ textAlign: 'center', flex: 1 }}>
              <Typography
                variant='h5'
                sx={{ fontWeight: 700, color: 'primary.main' }}
              >
                500+
              </Typography>
              <Typography variant='body1' sx={{ color: '#4a5568' }}>
                Companies
              </Typography>
            </Box>

            <Box sx={{ textAlign: 'center', flex: 1 }}>
              <Typography
                variant='h5'
                sx={{ fontWeight: 700, color: 'primary.main' }}
              >
                15,000+
              </Typography>
              <Typography variant='body1' sx={{ color: '#4a5568' }}>
                Successful Matches
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
