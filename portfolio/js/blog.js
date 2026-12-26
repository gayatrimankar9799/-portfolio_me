/*
  Renders blog cards on index.html and the full article on blog/post.html.

  To add or remove a post, edit assets/blog/posts.json only.
  Put featured images in assets/blog/images/ and point the "image" field at them.

  Each post looks like this:
  {
    "id": "short-id",
    "title": "Article title",
    "date": "2026-12-26",
    "category": "Projects",
    "excerpt": "One or two sentences for the card.",
    "image": "assets/blog/images/example.jpg",
    "content": "First paragraph.\n\nSecond paragraph."
  }
*/

(function () {
  var list = document.getElementById("blog-list");
  var article = document.getElementById("blog-article");
  if (!list && !article) return;

  var onArticlePage = Boolean(article);
  var postsUrl = onArticlePage ? "../assets/blog/posts.json" : "assets/blog/posts.json";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(value) {
    var match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || "");
    if (!match) return value || "";
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    var month = months[Number(match[2]) - 1];
    if (!month) return value;
    return month + " " + Number(match[3]) + ", " + match[1];
  }

  function assetPath(path) {
    if (!path) return "";
    if (/^(https?:)?\/\//.test(path) || path.charAt(0) === "/") return path;
    var clean = path.replace(/^\.\//, "");
    return onArticlePage ? "../" + clean : clean;
  }

  function comingSoonCard() {
    return (
      '<article class="card blog-card blog-card-soon">' +
        '<div class="blog-card-body">' +
          "<h3>Coming Soon</h3>" +
          "<p>New technical articles and project write-ups are coming soon.</p>" +
        "</div>" +
      "</article>"
    );
  }

  function renderList(posts) {
    if (!list) return;
    if (!Array.isArray(posts) || posts.length === 0) {
      list.innerHTML = comingSoonCard();
      return;
    }

    list.innerHTML = posts.map(function (post) {
      var id = encodeURIComponent(post.id || "");
      var image = post.image
        ? '<img class="blog-card-image" src="' + escapeHtml(assetPath(post.image)) + '" alt="" loading="lazy" />'
        : "";
      return (
        '<article class="card blog-card reveal is-visible">' +
          image +
          '<div class="blog-card-body">' +
            '<p class="blog-card-meta">' + escapeHtml(formatDate(post.date)) + "</p>" +
            "<h3>" + escapeHtml(post.title || "Untitled") + "</h3>" +
            '<ul class="tags"><li>' + escapeHtml(post.category || "Note") + "</li></ul>" +
            "<p>" + escapeHtml(post.excerpt || "") + "</p>" +
            '<a class="btn btn-outline" href="blog/post.html?id=' + id + '">Read More</a>' +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function paragraphs(text) {
    var parts = String(text || "").split(/\n{2,}/).map(function (part) {
      return part.trim();
    }).filter(Boolean);

    if (!parts.length) return "";
    return parts.map(function (part) {
      return "<p>" + escapeHtml(part).replace(/\n/g, "<br />") + "</p>";
    }).join("");
  }

  function renderArticle(posts) {
    if (!article) return;
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    var postsList = Array.isArray(posts) ? posts : [];
    var post = postsList.find(function (item) {
      return String(item.id) === String(id);
    });

    if (!post) {
      article.innerHTML =
        "<h1>Article not available</h1>" +
        "<p>This article is missing, or the blog list is empty.</p>";
      document.title = "Blog | Gayatri Mankar | Technical Professional";
      return;
    }

    document.title = (post.title || "Blog") + " | Gayatri Mankar";
    var image = post.image
      ? '<img class="article-image" src="' + escapeHtml(assetPath(post.image)) + '" alt="" />'
      : "";
    var body = paragraphs(post.content || post.excerpt || "");

    article.innerHTML =
      '<p class="eyebrow">' + escapeHtml(post.category || "Note") + "</p>" +
      "<h1>" + escapeHtml(post.title || "Untitled") + "</h1>" +
      '<p class="blog-card-meta">' + escapeHtml(formatDate(post.date)) + "</p>" +
      image +
      '<div class="article-body">' + body + "</div>";
  }

  fetch(postsUrl)
    .then(function (response) {
      if (!response.ok) throw new Error("posts.json could not be loaded");
      return response.json();
    })
    .then(function (posts) {
      renderList(posts);
      renderArticle(posts);
    })
    .catch(function () {
      renderList([]);
      if (article) {
        article.innerHTML =
          "<h1>Coming Soon</h1>" +
          "<p>New technical articles and project write-ups are coming soon.</p>";
      }
    });
})();
