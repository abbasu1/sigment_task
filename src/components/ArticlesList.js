import { NavigateTo, signal } from 'sigment';
import ArticleService from '../services/ArticleService';

function ArticlesList() {
    const [articles, setArticles] = signal(ArticleService.getAll());

    function handleDelete(id) {
        if (confirm("Are you sure you want to delete this article?")) {
            ArticleService.delete(id);
            // Update local state signal to trigger immediate re-render
            setArticles(ArticleService.getAll());
        }
    }

    return div({ class: "articles-page" },
        div({ class: "page-header" },
            h1("Articles"),
            button({ class: "btn-new", onClick: () => NavigateTo("/article/new") }, "New Article")
        ),
        () => {
            const currentArticles = articles();
            return currentArticles.length === 0
                ? p("No articles found. Create your first one!")
                : div({ class: "articles-list" },
                    currentArticles.map(article =>
                        div({ class: "article-card", key: article.id },
                            h3(article.title),
                            p({ class: "excerpt" }, article.body.substring(0, 100) + "..."),
                            span({ class: "date" }, new Date(article.createdAt).toLocaleDateString()),
                            div({ class: "card-actions" },
                                button({ class: "btn-view", onClick: () => NavigateTo(`/article/${article.id}`) }, "View"),
                                button({ class: "btn-edit", onClick: () => NavigateTo(`/article/edit/${article.id}`) }, "Edit"),
                                button({ class: "btn-delete", onClick: () => handleDelete(article.id) }, "Delete")
                            )
                        )
                    )
                );
        }
    );
}

export default ArticlesList;
