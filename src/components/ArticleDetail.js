import { NavigateTo } from 'sigment';
import ArticleService from '../services/ArticleService';

function ArticleDetail(props) {
    const article = ArticleService.getById(props.id);

    if (!article) {
        return div({ class: "not-found" },
            h1("404 - Article Not Found"),
            p("The article you are looking for does not exist."),
            button({ onClick: () => NavigateTo("/articles") }, "Back to Articles")
        );
    }

    return div({ class: "article-detail" },
        div({ class: "detail-header" },
            button({ class: "btn-back", onClick: () => NavigateTo("/articles") }, "← Back"),
            span({ class: "date" }, new Date(article.createdAt).toLocaleString())
        ),
        h1(article.title),
        div({ class: "article-body" },
            article.body.split('\n').map(line => p(line))
        ),
        div({ class: "detail-actions" },
            button({ class: "btn-edit", onClick: () => NavigateTo(`/article/edit/${article.id}`) }, "Edit This Article")
        )
    );
}

export default ArticleDetail;
