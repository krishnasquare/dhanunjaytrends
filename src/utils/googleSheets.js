import axios from 'axios';

/**
 * DHANUNJAYTRENDS - GOOGLE SHEETS DYNAMIC CONTENT LOADER
 * This utility fetches data from a "Published to Web" Google Sheet in CSV format.
 */

// User's Published Spreadsheet ID
const PUB_ID = '2PACX-1vSsIlOiRY2Kpjq7MQKM-ylg1HvbgCSzXUuns2ge9x_NErWDywc7AOojxHPtJmYEr8wpyDV3GlLae7zU';

// Tab GIDs (Found in the URL when switching tabs in Google Sheets)
const PRODUCTS_GID = '1094797967';
const CATEGORIES_GID = '1048396768';
const CONFIG_GID = '1500125550';
const HERO_GID = '1109435513';


/**
 * Simple CSV Parser to handle basic Google Sheet exports
 */
const parseCSV = (csv) => {
    if (!csv) return [];
    const lines = csv.split('\n');
    if (lines.length < 2) return [];
    
    // Simple comma split for now (Google Sheet CSVs are usually clean)
    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));

    const result = [];
    for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        
        // Handle basic quoted fields
        const values = lines[i].match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g);
        if (!values) continue;

        const obj = {};
        headers.forEach((header, index) => {
            let val = values[index] ? values[index].trim().replace(/^"|"$/g, '') : '';
            obj[header] = val;
        });
        result.push(obj);
    }
    return result;
};

export const fetchProducts = async () => {
    try {
        const url = `https://docs.google.com/spreadsheets/d/e/${PUB_ID}/pub?gid=${PRODUCTS_GID}&output=csv`;
        const response = await axios.get(url);
        const data = parseCSV(response.data);

        return data.map((item, index) => ({
            id: item.ID || index,
            name: item.Name || 'Untitled Product',
            price: parseInt(item.Price) || 0,
            category: item.Category || 'Collection',
            images: [
                item['Image 1'],
                item['Image 2'],
                item['Image 3']
            ].filter(url => url && url.startsWith('http')),
            description: item.Description || '',
            stock: parseInt(item.Stock) || 0,
            isNew: item.IsNew?.toUpperCase() === 'TRUE'
        }));
    } catch (error) {
        console.error('Error fetching Products CSV:', error);
        return getMockProducts();
    }
};

export const fetchHeroSlides = async () => {
    try {
        const url = `https://docs.google.com/spreadsheets/d/e/${PUB_ID}/pub?gid=${HERO_GID}&output=csv`;
        const response = await axios.get(url);
        const data = parseCSV(response.data);

        if (data.length === 0 || !data[0].ImageURL) throw new Error("Hero data missing");

        return data.map(item => ({
            image: item.ImageURL || '',
            title1: item.Title1 || '',
            title2: item.Title2 || '',
            subtitle: item.Subtitle || ''
        }));
    } catch (error) {
        return getMockHeroSlides();
    }
};

export const fetchCategories = async () => {
    try {
        const url = `https://docs.google.com/spreadsheets/d/e/${PUB_ID}/pub?gid=${CATEGORIES_GID}&output=csv`;
        const response = await axios.get(url);
        const data = parseCSV(response.data);

        if (data.length === 0) throw new Error("Category data missing");

        return data.map(item => ({
            name: item.Name || '',
            description: item.Description || '',
            image: item.ImageURL || '',
            count: item.Count || 'New Collection'
        }));
    } catch (error) {
        return getMockCategories();
    }
};

export const fetchSiteConfig = async () => {
    try {
        const url = `https://docs.google.com/spreadsheets/d/e/${PUB_ID}/pub?gid=${CONFIG_GID}&output=csv`;
        const response = await axios.get(url);
        const data = parseCSV(response.data);

        // Convert key-value rows to an object
        const config = {};
        data.forEach(row => {
            if (row.Key) config[row.Key] = row.Value;
        });
        return config;
    } catch (error) {
        return {
            AboutImage: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=1000',
            AboutTitle: 'Crafted by Hand, Worn with Pride',
            AboutText: 'At Dhanunjaytrends, we believe every saree tells a story. From the rhythmic clatter of the handloom to the final stroke of gold zari.',
            AboutYears: '25+'
        };
    }
};


// --- FALLBACK MOCK DATA ---

const getMockHeroSlides = () => [
    {
        image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=2000',
        title1: 'Timeless',
        title2: 'Elegance',
        subtitle: 'Dhanunjaytrends Exclusive'
    },
    {
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=2000',
        title1: 'Royal',
        title2: 'Heritage',
        subtitle: 'Authentic Weaves'
    }
];

const getMockProducts = () => [
    {
        id: 1,
        name: 'Pink-Emerald Green Silk-Cotton South Saree',
        price: 8999,
        category: 'South Silk',
        images: ['https://yeshansarees.com/cdn/shop/files/chilli-red-silver-premium-soft-silk-borderless-silver-butta-south-saree.jpg'],
        description: 'Traditional South Indian saree with woven butti designs.',
        stock: 5,
        isNew: true
    }
];

const getMockCategories = () => [
    {
        name: 'Banarasi Brocade',
        description: 'Vibrant colors and intricate floral patterns that define Indian tradition.',
        image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800',
        count: '85+ Designs'
    },
    {
        name: 'Kanchipuram Silk',
        description: 'The queen of silks, known for its temple-inspired borders and thick gold zari.',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
        count: '120+ Designs'
    }
];

