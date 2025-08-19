
const ArticleStructuredData = ({ title = "", description = "", url = "", imageUrl = " ", datePublished = "", type = "Article" }) => {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": type,
        "headline": title,
        "description": description,
        "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url
        },
        "image": {
            "@type": "ImageObject",
            "url": imageUrl
        },
        "datePublished": datePublished
    };

    return (
        <script type="application/ld+json">
            {JSON.stringify(structuredData)}
        </script>
    );
};

export default ArticleStructuredData;
