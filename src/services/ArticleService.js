import initialArticles from '../data/articles.json';

const STORAGE_KEY = 'sigment_articles';

class ArticleService {
    constructor() {
        this.init();
    }

    init() {
        if (!localStorage.getItem(STORAGE_KEY)) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialArticles));
        }
    }

    getAll() {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    }

    getById(id) {
        const articles = this.getAll();
        return articles.find(a => a.id === parseInt(id));
    }

    save(articles) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    }

    create(article) {
        const articles = this.getAll();
        const newArticle = {
            ...article,
            id: articles.length > 0 ? Math.max(...articles.map(a => a.id)) + 1 : 1,
            createdAt: new Date().toISOString()
        };
        articles.push(newArticle);
        this.save(articles);
        return newArticle;
    }

    update(id, updatedFields) {
        const articles = this.getAll();
        const index = articles.findIndex(a => a.id === parseInt(id));
        if (index !== -1) {
            articles[index] = { ...articles[index], ...updatedFields };
            this.save(articles);
            return articles[index];
        }
        return null;
    }

    delete(id) {
        const articles = this.getAll();
        const filtered = articles.filter(a => a.id !== parseInt(id));
        this.save(filtered);
        return true;
    }
}

export default new ArticleService();
