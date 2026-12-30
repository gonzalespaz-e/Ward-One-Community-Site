import PageLayout from "../../components/page-layout/PageLayout";
import ArticleBlock from "../../components/article-block/ArticleBlock";
import articles from "../../data/articles.json";
const Articles = () => {
    return (
        <PageLayout
            title="Articles"
            color="var(--banner-articles)"
            intro="Explore articles and reflections on Ward One’s people, places, and lasting legacy."
        >
            <div>
                {articles.map((article) => (
                    <ArticleBlock
                        key={article._id}
                        title={article.title}
                        publisher={article.publisher}
                        author={article.author}
                        date={article.date}
                        summary={article.summary}
                        url={article.url}
                        img={require(`../../assets/images/articles/${article.img_name}`)}
                    />
                ))}
            </div>
        </PageLayout>
    );
};

export default Articles;
