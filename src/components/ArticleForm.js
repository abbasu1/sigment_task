import { NavigateTo, signal } from 'sigment';
import ArticleService from '../services/ArticleService';

function ArticleForm(props) {
    // Ensure we have a valid ID if editing
    const isEdit = props && props.id !== undefined && props.id !== 'new';
    const articleId = isEdit ? parseInt(props.id) : null;

    const initialData = isEdit ? ArticleService.getById(articleId) : { title: '', body: '' };

    if (isEdit && !initialData) {
        return div({ class: "error-page" },
            h1("Error"),
            p(`Article with ID ${props.id} not found.`),
            button({ class: "btn-secondary", onClick: () => NavigateTo("/articles") }, "Back to Articles")
        );
    }

    const [title, setTitle] = signal(initialData.title);
    const [body, setBody] = signal(initialData.body);

    function handleSubmit(e) {
        e.preventDefault();

        const titleVal = title();
        const bodyVal = body();

        if (!titleVal || !bodyVal) {
            alert("Title and Body are required.");
            return;
        }

        const articleData = { title: titleVal, body: bodyVal };

        if (isEdit) {
            ArticleService.update(articleId, articleData);
        } else {
            ArticleService.create(articleData);
        }

        NavigateTo("/articles");
    }

    return div({ class: "form-container" },
        h1(isEdit ? "Edit Article" : "New Article"),
        form({ onSubmit: handleSubmit, class: "article-form" },
            div({ class: "form-group" },
                label({ for: "title" }, "Title"),
                input({
                    id: "title",
                    type: "text",
                    value: title(),
                    onInput: (e) => setTitle(e.target.value),
                    placeholder: "Enter title"
                })
            ),
            div({ class: "form-group" },
                label({ for: "body" }, "Body"),
                textarea({
                    id: "body",
                    onInput: (e) => setBody(e.target.value),
                    placeholder: "Enter content",
                    rows: 10
                }, body())
            ),
            div({ class: "form-actions" },
                button({ type: "submit", class: "btn-primary" }, isEdit ? "Update" : "Create"),
                button({ type: "button", class: "btn-secondary", onClick: () => NavigateTo("/articles") }, "Cancel")
            )
        )
    );
}

export default ArticleForm;
