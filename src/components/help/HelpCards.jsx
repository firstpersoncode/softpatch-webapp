import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Button,
} from '@mui/material';
import Link from 'next/link';

export default function HelpCards({ cards }) {
  return (
    <Box sx={{ mb: 8 }}>
      <Typography
        variant="h5"
        sx={{ fontWeight: 600, mb: 3, textAlign: 'center' }}
      >
        Still need help?
      </Typography>
      <Grid container spacing={3}>
        {cards.map((card, index) => (
          <Grid size={{ xs: 12, sm: 6 }} key={index}>
            <Link
              href={card.href}
              target="_blank"
              style={{ textDecoration: 'none' }}
            >
              <Card
                sx={{
                  height: '100%',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                  cursor: 'pointer',
                }}
              >
                <CardContent
                  sx={{
                    textAlign: 'center',
                    py: 4,
                  }}
                >
                  <Box
                    sx={{
                      color: 'primary.main',
                      mb: 2,
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    {card.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary', mb: 3 }}
                  >
                    {card.description}
                  </Typography>
                  <Button variant="outlined" size="small">
                    {card.action}
                  </Button>
                </CardContent>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
