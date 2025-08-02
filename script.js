
        const API_KEY = 'f386ebc542074bfa9bd068845b97256e';
        let currentNews = [];
        let currentLanguage = 'en';
        let currentCountry = 'us';

        document.addEventListener('DOMContentLoaded', function() {
            const newsContainer = document.getElementById('newsContainer');
            const searchInput = document.getElementById('searchInput');
            const searchButton = document.getElementById('searchButton');
            const clearButton = document.getElementById('clearButton');
            const languageSelect = document.getElementById('languageSelect');
            
            // Fetch initial news
            fetchNews('general');
            
            // Language change handler
            languageSelect.addEventListener('change', function() {
                const selectedOption = this.options[this.selectedIndex];
                currentLanguage = selectedOption.getAttribute('data-lang');
                currentCountry = this.value;
                fetchNews('general');
            });
            
            // Search functionality
            searchButton.addEventListener('click', () => {
                const searchTerm = searchInput.value.trim();
                if (searchTerm) {
                    fetchNews(searchTerm);
                }
            });
            
            // Clear search
            clearButton.addEventListener('click', () => {
                searchInput.value = '';
                fetchNews('general');
            });
            
            // Search on Enter key
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const searchTerm = searchInput.value.trim();
                    if (searchTerm) {
                        fetchNews(searchTerm);
                    }
                }
            });
            
            async function fetchNews(query = 'general') {
                newsContainer.innerHTML = '<div class="loading">Loading news...</div>';
                
                try {
                    let url;
                    if (query === 'general') {
                        url = `https://newsapi.org/v2/top-headlines?country=${currentCountry}&pageSize=50&apiKey=${API_KEY}`;
                    } else {
                        url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=${currentLanguage}&sortBy=publishedAt&pageSize=50&apiKey=${API_KEY}`;
                    }
                    
                    const response = await fetch(url);
                    const data = await response.json();
                    
                    if (data.articles && data.articles.length > 0) {
                        currentNews = data.articles;
                        displayNews(currentNews);
                    } else {
                        newsContainer.innerHTML = '<div class="loading">No news articles found. Try a different search or language.</div>';
                    }
                } catch (error) {
                    console.error('Error fetching news:', error);
                    newsContainer.innerHTML = '<div class="loading">Failed to load news. Please try again later.</div>';
                }
            }
            
            function displayNews(articles) {
                newsContainer.innerHTML = '';
                
                articles.forEach(article => {
                    if (!article.title || !article.description) return;
                    
                    const card = document.createElement('div');
                    card.className = 'news-card';
                    
                    card.innerHTML = `
                        ${article.urlToImage ? `<img src="${article.urlToImage}" alt="${article.title}" onerror="this.style.display='none'">` : ''}
                        <div class="news-content">
                            <h3>${article.title}</h3>
                            <p>${article.description}</p>
                            ${article.source?.name ? `<p class="source">Source: ${article.source.name}</p>` : ''}
                            ${article.publishedAt ? `<p class="date">${new Date(article.publishedAt).toLocaleDateString()}</p>` : ''}
                        </div>
                    `;
                    
                    if (article.url) {
                        card.addEventListener('click', () => {
                            window.open(article.url, '_blank');
                        });
                    }
                    
                    newsContainer.appendChild(card);
                });
            }
        });
  