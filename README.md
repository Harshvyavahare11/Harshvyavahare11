# Professional Portfolio Template - Harsh Vyavahare

This is a complete, lightweight, premium light-theme portfolio website blueprint designed for a 3rd-year B.Tech Computer Science & Engineering (CSE) student. It is built using clean, semantic **HTML5**, modern **CSS3** variables and layout engines, and lightweight **Vanilla JavaScript**.

---

## 📂 Project Structure

```
Portfolio/
├── index.html       # Main webpage structure with customizable placeholders
├── styles.css       # Layouts, CSS custom variables, custom animations
├── script.js        # Navbar triggers, project filtering, modal dialogs, validations
├── README.md        # This configuration guide
├── profile.jpg      # Your profile photo (replace placeholder)
├── resume.pdf       # Your CV download link target (replace placeholder)
└── project*-thumbnail.jpg  # Your project screenshots (replace placeholders)
```

---

## 🛠️ Student Customization Checklist

To launch your completed portfolio, please supply the following files and edit the indicated placeholders:

### 1. Media Assets & Recommended Sizes
- **Profile Photo (`profile.jpg`)**:
  - *Recommendation*: A professional, front-facing portrait.
  - *Dimensions*: Square crop, minimum **800 x 800 px** (72 dpi, JPEG or PNG format).
- **Resume Document (`resume.pdf`)**:
  - *Recommendation*: Keep it under **2 MB** and verify it is named exactly `resume.pdf` in the root folder so that the header download button operates.
- **Project Previews (`project1-thumbnail.jpg`, etc.)**:
  - *Recommendation*: Desktop dashboard screenshots showing off your projects.
  - *Dimensions*: Landscape aspect ratio, **16:10 or 16:9** (e.g., **1200 x 800 px**).
- **Favicon (`favicon.png`)**:
  - *Dimensions*: **32 x 32 px** PNG file representing your custom icon.

### 2. File Customization Details
- **`index.html` edits**:
  - Open the file in an editor (like VS Code).
  - Search for `STUDENT REPLACEMENT NOTE` comments.
  - Replace the placeholder descriptions under **About**, **Education Timeline**, and **Certifications** with your actual graduation scores and certificate credential codes.
  - Set your custom social links inside the header, footer, and contact section.
- **`script.js` edits**:
  - Update the `projectDatabase` at the top of the file with your specific projects, descriptive paragraphs, exact tags, and live repository links.

### 3. Activating the Contact Form
Your template comes pre-wired with client-side form validation. To receive emails from recruiters, choose one of these backend solutions:
- **Option A: Formspree (Easiest)**:
  1. Create a free account at [Formspree](https://formspree.io).
  2. Create a new form and copy the endpoint URL (e.g. `https://formspree.io/f/xbjnzqkd`).
  3. Replace `action="#"` in your form tag in `index.html` with your custom endpoint URL:
     ```html
     <form class="contact-form" id="contact-form" action="https://formspree.io/f/your-form-id" method="POST">
     ```
- **Option B: Netlify Forms (If deploying on Netlify)**:
  1. Simply add the `data-netlify="true"` attribute to your form tag in `index.html`:
     ```html
     <form class="contact-form" id="contact-form" data-netlify="true" method="POST">
     ```

---

## 🖥️ Running Locally
To test the site features (especially the JavaScript dynamic filters and progress bars) on your local computer:

1. **Option A: VS Code Extension**:
   - Install the **Live Server** extension in Visual Studio Code.
   - Click the **Go Live** button in the bottom status bar.
2. **Option B: Python Command-Line Server**:
   - If Python is installed, open your shell terminal in the project directory and run:
     ```bash
     python -m http.server 8000
     ```
   - Open your web browser and navigate to `http://localhost:8000`.

---

## 🚀 Deployment Guide

### Hosting on GitHub Pages (Free)
1. Log in to [GitHub](https://github.com) and create a public repository.
   - For a primary domain like `https://username.github.io`, name the repo exactly `username.github.io` (replace `username` with your GitHub username).
2. Commit and push your local files:
   ```bash
   git init
   git add .
   git commit -m "Initialize professional portfolio site"
   git branch -M main
   git remote add origin https://github.com/yourusername/yourrepo.git
   git push -u origin main
   ```
3. Enable Pages:
   - In your repository page, click **Settings** (gear icon) -> **Pages** (left sidebar).
   - Under *Build and deployment*, set the Source to **Deploy from a branch**.
   - Under *Branch*, select **main** and folder **/** (root), then click **Save**.
   - Your site will live at `https://yourusername.github.io/` within a few minutes!

### Hosting on Vercel (Free)
1. Sign up on [Vercel](https://vercel.com) using your GitHub credentials.
2. Click **Add New** -> **Project**.
3. Import your portfolio repository from the GitHub panel list.
4. Leave build settings default (Vercel automatically detects HTML/CSS/JS). Click **Deploy**.
5. Your portfolio is assigned a custom production URL (e.g. `yourproject.vercel.app`).

---

## 🌐 Custom Domains & SSL

If you purchase a custom domain (e.g. `harshvyavahare.com`) from a registrar (GoDaddy, Namecheap, Google Domains):

### 1. Linking to GitHub Pages
- Go to your repository **Settings** -> **Pages**.
- In the **Custom Domain** input box, type your domain name (e.g., `harshvyavahare.com`) and click **Save**.
- **Configure DNS records with your registrar**:
  - Add standard `A` records mapping your domain to GitHub’s global IP addresses:
    - `185.199.108.153`
    - `185.199.109.153`
    - `185.199.110.153`
    - `185.199.111.153`
  - Add a `CNAME` record for `www` pointing to your pages domain (`yourusername.github.io`).
- Check **Enforce HTTPS** inside GitHub Pages Settings to acquire a free SSL certificate.

### 2. Linking to Vercel
- Go to your Vercel Dashboard -> Select project -> **Settings** -> **Domains**.
- Add your custom domain. Vercel will output the required DNS target parameters:
  - An `A` record pointing to Vercel IP: `76.76.21.21`
  - Or a `CNAME` for subdomains pointing to: `cname.vercel-dns.com`
- Vercel automatically secures custom domains with Let's Encrypt SSL certificates.
