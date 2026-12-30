import "./ArticleBlock.css";

/*1 article - picture on the left side. Details and link on the right */


const ArticleBlock = ({ title, publisher, author, date, summary, url, img }) => {
    return (
        <article className="article-block">
            <img src={img} alt="" />
            <div>
                <p className="article-kicker">Article</p>
                <h2> {title} </h2>
                <p className="article-byline">{publisher} &middot; {author} &middot; {date} </p>
                <p>{summary}</p>
                <a href={url} target="_blank" rel="noreferrer">Read Article</a>
            </div>
        </article>
    );
};

export default ArticleBlock;