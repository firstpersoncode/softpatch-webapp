import { Box } from '@mui/material';
import SideBar from '@/components/publicPages/openings/SideBar';
import TopBar from '@/components/publicPages/openings/TopBar';
import JobList from '@/components/publicPages/openings/JobList';
import { countOpenings, getOpenings } from '@/services/opening';
import { cache } from 'react';

const withCacheGetOpenings = cache(getOpenings);
const withCacheCountOpenings = cache(countOpenings)



export async function generateMetadata(_, parent) {
  // v 2.0.0
  try {
    const openings = await withCacheCountOpenings({});
    const previousImages = (await parent).openGraph?.images || [];

    return {
      title: 'Job Openings',
      description: `Explore more than ${openings} exciting job opportunities and apply to join our team. Discover your next career and move with us!`,
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/openings`,
      openGraph: {
        images: [
          process.env.NEXT_PUBLIC_BASE_URL + '/logo.png',
          ...previousImages,
        ],
      },
    };
  } catch (error) {
    return {
      title: 'Page Not Found',
    };
  }
}

const DRAWER_WIDTH = 320;

export default async function Openings() {
  const openings = await withCacheGetOpenings({ page: 1, limit: 12 });

  return (
    <Box
      sx={{
        display: 'flex',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        position: 'relative',
      }}
    >
      <SideBar />
      <Box
        component='main'
        sx={{
          flexGrow: 1,
          px: 2,
          pb: 2,
          background: 'transparent',
          position: 'relative',
          zIndex: 1,
          transition: '.3s all ease-in-out',
          minHeight: '100vh',
        }}
      >
        <TopBar />
        <JobList openings={openings} />
      </Box>
    </Box>
  );
}
