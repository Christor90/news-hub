import { useState, useEffect } from 'react';
import axios from 'axios';
import CategorySelector from './components/CategorySelector';
import NewsList from './components/NewsList';
import Pagination from './components/Pagination';
import { SiApplenews } from 'react-icons/si';

function App() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('general');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
  const PAGE_SIZE = 20;

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(
          `https://newsapi.org/v2/top-headlines?country=us&category=${category}&page=${currentPage}&pageSize=${PAGE_SIZE}&apiKey=${API_KEY}`

          // `https://newsapi.org/v2/everything?q=bitcoin&apiKey=122faf7fc45a485c893c957c4625fdee`

          // `https://newsapi.org/v2/everything?q=Apple&from=2026-01-02&sortBy=popularity&apiKey=${API_KEY}`

          // `https://newsapi.org/v2/top-headlines/sources?apiKey=${API_KEY}`
        );
        console.log(response);
        const articles = response.data.articles || [];
        setNews(articles);
        setTotalResults(response.data.totalResults || 0);
        setTotalPages(Math.ceil((response.data.totalResults || 0) / PAGE_SIZE));
      } catch (error) {
        setError(error?.response?.data?.message || 'Error fetching news');
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, [category, currentPage, API_KEY, PAGE_SIZE]);

  const handleCategoryChange = (newCategory) => {
    setCategory(newCategory);
    setCurrentPage(1);
  };

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <div className="min-h-screen bg-sky-950">
      <header className="bg-primary text-primary-content p-4">
        <div className="container mx-auto flex items-center">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <SiApplenews className="text-amber-400" />
            News |<h1 className="text-amber-400">Hub</h1>
          </h1>
        </div>
      </header>
      <main className="container mx-auto p-4">
        <div className="mb-6">
          <CategorySelector
            category={category}
            onCategoryChange={handleCategoryChange}
          />
        </div>
        <div className="mb-6 text-center">
          <p className="text-lg text-amber-400">
            Total Results: {totalResults}
          </p>
        </div>
        {loading && (
          <div className="flex justify-center">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        )}
        {error && <div className="alert alert-error">{error}</div>}
        {!loading && !error && (
          <>
            <NewsList articles={news} />
            {totalPages > 1 && (
              <div>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPrev={handlePrev}
                  onNext={handleNext}
                />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default App;
