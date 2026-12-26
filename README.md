# -portfolio_me
Gayatri Mankar is a Technical Professional from Pune with a B.E. in Computer Engineering (2026). She works across full-stack Java development, Python data analytics, and DevOps tools like Docker and Jenkins, and is looking for entry-level roles.
Gayatri Mankar | Portfolio Website

Personal portfolio website of Gayatri Mankar, a Technical Professional from Pune, India, showcasing her education, technical skills, internship experience, projects, certifications, and technical blog.

Live site: TODO: add link after deployment

Features
Home section with a background video, profile photo, and professional summary
Sections for About Me, Education, Technical Skills, Work Experience, Projects, Certifications, Blog, and Contact
Responsive design for mobile, tablet, and desktop, with a hamburger menu on small screens
Blog section driven by a JSON file, with a "Coming Soon" message when no posts exist
Download Resume button (PDF and DOCX)
Smooth scrolling, active section highlight, and fade-in animations (respects reduced-motion settings)
Sections
Home
About Me
Education
Technical Skills
Work Experience
Projects
Certifications and Achievements
Blog
Contact
Tech Stack
HTML5
CSS3 (CSS variables for theme colors and fonts)
JavaScript (vanilla, no frameworks)
Google Fonts (Fraunces, Inter)
Project Structure
portfolio/
├── index.html            # Main page with all sections
├── css/
│   └── style.css         # Theme, layout, and animations
├── js/
│   ├── main.js           # Navigation, scroll, and fade-in effects
│   └── blog.js           # Loads blog posts from posts.json
├── blog/
│   └── post.html         # Full article view
└── assets/
    ├── images/           # profile.jpg
    ├── videos/           # me.mp4
    ├── resume/           # Resume (PDF and DOCX)
    └── blog/
        ├── posts.json    # Blog post list
        └── images/       # Blog featured images
Run Locally
Clone the repository:
bash
git clone https://github.com/your-username/portfolio.git
cd portfolio
Start a local server (Python 3):
bash
python -m http.server 8000
Open http://localhost:8000 in your browser.

If port 8000 is busy, use another port, for example python -m http.server 8080.

Updating the Website
Personal info, sections, and text: edit index.html.
Colors, fonts, and spacing: edit the CSS variables in css/style.css.
Blog posts: add an entry to assets/blog/posts.json (fields: id, title, date, category, excerpt, image, content) and put the featured image in assets/blog/images/.
Resume: replace the files in assets/resume/ with the latest version, keeping the same file names.
Contact
Email: gayatriimankar9799@gmail.com
Phone: +91 8767019628
LinkedIn: TODO: add URL
GitHub: TODO: add URL
License

This project is for personal portfolio use. All content belongs to Gayatri Mankar.
