'use client';

import { useState } from 'react';
import { Container, Grid } from '@mui/material';
import BlogSearchBar from './BlogSearchBar';
import BlogSidebar from './BlogSidebar';
import FeaturedPosts from './FeaturedPosts';
import RegularPosts from './RegularPosts';
import NoResults from './NoResults';

export default function BlogClient({ blogPosts, categories }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const handleSearchChange = (value) => {
    if (selectedCategory !== 'all') {
      setSelectedCategory('all');
    }
    setSearchQuery(value);
  };

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter((post) => post.featured);
  const regularPosts = filteredPosts.filter((post) => !post.featured);

  return (
    <>
      <BlogSearchBar searchQuery={searchQuery} onSearchChange={handleSearchChange} />

      <Container maxWidth="lg" sx={{ pb: 10 }}>
        <Grid container spacing={4}>
          {/* Sidebar */}
          <Grid size={{ xs: 12, md: 3 }}>
            <BlogSidebar
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </Grid>

          {/* Main Content */}
          <Grid size={{ xs: 12, md: 9 }}>
            {filteredPosts.length === 0 ? (
              <NoResults />
            ) : (
              <>
                <FeaturedPosts posts={featuredPosts} />
                <RegularPosts posts={regularPosts} />
              </>
            )}
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
