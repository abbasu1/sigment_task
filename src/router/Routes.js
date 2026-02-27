
const Routes = {
  "/": {
    loader: () => import('../components/About')
  },
  "about": {
    path: "/about",
    loader: () => import('../components/About')
  },
  "articles": {
    path: "/articles",
    loader: () => import('../components/ArticlesList')
  },
  "article/new": {
    path: "/article/new",
    loader: () => import('../components/ArticleForm')
  },
  "article-edit": {
    path: "/article/edit/:id",
    loader: () => import('../components/ArticleForm')
  },
  "article-detail": {
    path: "/article/:id",
    loader: () => import('../components/ArticleDetail')
  },
  fallback: {
    loader: () => import("../components/About")
  }
};

export default Routes;