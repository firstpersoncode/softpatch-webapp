'use client';

import { useState } from 'react';
import { Container } from '@mui/material';
import SearchBar from './SearchBar';
import CategoryFilters from './CategoryFilters';
import FAQSection from './FAQSection';
import NoResults from './NoResults';
import HelpCards from './HelpCards';

export default function HelpClient({ faqCategories, helpCards }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredCategories = faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter(
        (q) =>
          searchQuery === '' ||
          q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter(
      (category) =>
        (selectedCategory === 'all' || category.id === selectedCategory) &&
        category.questions.length > 0
    );

  return (
    <>
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onCategoryReset={() => {
          if (selectedCategory !== 'all') {
            setSelectedCategory('all');
          }
        }}
      />

      <Container maxWidth="lg" sx={{ pb: 10 }}>
        <CategoryFilters
          categories={faqCategories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {filteredCategories.length > 0 ? (
          <FAQSection categories={filteredCategories} />
        ) : (
          <NoResults searchQuery={searchQuery} />
        )}

        <HelpCards cards={helpCards} />
      </Container>
    </>
  );
}
