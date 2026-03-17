import axios from 'axios';
import dotenv from 'dotenv';
import supabase from '../config/supabase.js';
import { filterRelevantNews } from '../utils/filter.js';
import { analyzeSentiment } from '../utils/sentiment.js';
import { simplifyNews } from '../utils/simplify.js';

dotenv.config();

const NEWS_API_KEY = process.env.NEWS_API_KEY;
const NEWS_API_URL = 'https://newsapi.org/v2/everything';

const KEYWORDS = [
  'Nifty',
  'Sensex',
  'Indian stock market',
  'RBI',
  'IPO',
  'BSE',
  'NSE'
];

/**
 * Fetch news from NewsAPI
 */
export const fetchNewsFromAPI = async () => {
  try {
    const allNews = [];

    for (const keyword of KEYWORDS) {
      try {
        const response = await axios.get(NEWS_API_URL, {
          params: {
            q: keyword,
            sortBy: 'publishedAt',
            language: 'en',
            apiKey: NEWS_API_KEY,
            pageSize: 50
          }
        });

        if (response.data.articles) {
          allNews.push(...response.data.articles);
        }
      } catch (error) {
        console.error(`Error fetching news for keyword "${keyword}":`, error.message);
      }

      // Add small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
    }

    return allNews;
  } catch (error) {
    console.error('Error fetching news from API:', error.message);
    throw error;
  }
};

/**
 * Process and filter news
 */
export const processNews = (articles) => {
  try {
    // Filter relevant news
    let filtered = filterRelevantNews(articles);

    // Enhance with sentiment and simplification
    const processed = filtered.map(article => ({
      title: article.title,
      description: article.description,
      source: article.source?.name || 'Unknown',
      url: article.url,
      image: article.urlToImage,
      publishedAt: new Date(article.publishedAt),
      sentiment: analyzeSentiment(`${article.title} ${article.description}`),
      simplified: simplifyNews(article.title, article.description)
    }));

    return processed;
  } catch (error) {
    console.error('Error processing news:', error.message);
    throw error;
  }
};

/**
 * Store news in Supabase (avoid duplicates)
 */
export const storeNewsInSupabase = async (newsArticles) => {
  try {
    const existingTitles = new Set();

    // Get existing titles
    try {
      const { data: existingNews } = await supabase
        .from('news')
        .select('title');

      existingNews?.forEach(news => {
        existingTitles.add(news.title.toLowerCase());
      });
    } catch (error) {
      console.warn('Could not fetch existing news:', error.message);
    }

    // Filter out duplicates
    const newArticles = newsArticles.filter(article => {
      return !existingTitles.has(article.title.toLowerCase());
    });

    if (newArticles.length === 0) {
      console.log('No new articles to insert');
      return [];
    }

    // Insert new articles
    const { data, error } = await supabase
      .from('news')
      .insert(
        newArticles.map(article => ({
          title: article.title,
          description: article.description,
          source: article.source,
          url: article.url,
          image_url: article.image,
          published_at: article.publishedAt,
          sentiment: article.sentiment,
          simplified: article.simplified
        }))
      )
      .select();

    if (error) {
      console.error('Supabase insert error:', error);
      throw error;
    }

    console.log(`Inserted ${data?.length || 0} new articles`);
    return data || [];
  } catch (error) {
    console.error('Error storing news in Supabase:', error.message);
    throw error;
  }
};

/**
 * Get filtered news from Supabase
 */
export const getFilteredNews = async (limit = 50) => {
  try {
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching filtered news from Supabase:', error.message);
    throw error;
  }
};

/**
 * Get news by sentiment
 */
export const getNewsBySentiment = async (sentiment, limit = 20) => {
  try {
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .eq('sentiment', sentiment)
      .order('published_at', { ascending: false })
      .limit(limit);

    if (error) {
      throw error;
    }

    return data || [];
  } catch (error) {
    console.error('Error fetching news by sentiment:', error.message);
    throw error;
  }
};

/**
 * Refresh news data (fetch and store)
 */
export const refreshNewsData = async () => {
  try {
    console.log('Starting news refresh...');
    
    const rawNews = await fetchNewsFromAPI();
    console.log(`Fetched ${rawNews.length} articles from API`);
    
    const processedNews = processNews(rawNews);
    console.log(`Processed ${processedNews.length} articles after filtering`);
    
    const storedNews = await storeNewsInSupabase(processedNews);
    console.log(`Stored ${storedNews.length} new articles in Supabase`);
    
    return {
      total: rawNews.length,
      processed: processedNews.length,
      stored: storedNews.length
    };
  } catch (error) {
    console.error('Error during news refresh:', error.message);
    throw error;
  }
};
