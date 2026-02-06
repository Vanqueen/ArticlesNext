import React from 'react'
import ArticleFiltersBar from '@/components/articles/ArticleFiltersBar'
import parseFilters from '@/utils/parseFilters'
import { notFound } from 'next/navigation'

interface FilterPageProps {
  params: Promise<{
    filters: string[]
  }>
}

async function FilterPage(props: FilterPageProps) {
  const {filters: activeFilters} = await props.params;
  console.log(activeFilters);
  console.log(parseFilters(activeFilters));
  
  if (!activeFilters) {
    notFound();
  }

  return (
    <>
    <ArticleFiltersBar />
    </>
  )
}

export default FilterPage