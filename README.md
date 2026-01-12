# 📦 express-MVC-page-renderer

A simple **Express.js MVC-based application** that demonstrates how to render an HTML page through a controller instead of hardcoding routes, following a clean and modular **MVC (Model–View–Controller)** architecture.

---

## 🧠 About the Project

This project showcases:
- Proper use of the **MVC pattern** in Express.js
- How controllers can be responsible for serving views
- How to keep application logic modular and scalable
- Rendering an HTML file dynamically via a controller

The main goal is to ensure that when the application is hosted, the HTML page is served through the controller logic rather than being directly tied to the server configuration.

---

## 🚀 Features

- MVC-based folder structure
- Controller-driven HTML rendering
- Clean separation of concerns
- No hardcoded static file serving
- Beginner-friendly and scalable design

---

## 🗂 Project Structure

```
express-MVC-page-renderer/
├── src/
│ ├── controllers/
│ │ └── product.controller.js
│ ├── views/
│ │ └── index.html
├── index.js
├── server.js
├── package.json
├── .gitignore
└── README.md

```


---

## 🛠 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Mrutunjaya-Panda/express-MVC-page-renderer.git
2. Navigate to the project
   ```bash
   cd express-MVC-page-renderer
3. Install dependencies
   ```bash
   npm install
4. Run the server
   ```bash
   npm start

📍 Usage

After starting the server, open your browser and visit:
```bash
http://localhost:3000/
```
## 💡 Why app.use() Is Not Required Here

Important Note

Even though an HTML page is being rendered, using app.use() is not necessary in this project.

Explanation:

app.use() is typically used for middleware or for serving static assets (e.g., express.static()).

In this MVC approach, the HTML file is served via a specific route.

That route calls a controller function, which explicitly sends the HTML file using res.sendFile().

This keeps:

Routing logic clean

View rendering controlled by the controller

The application modular and MVC-compliant

📌 Therefore, the controller alone is sufficient to render the HTML page without using app.use().

📦 Technologies Used

Node.js

Express.js

HTML

MVC Architecture

👤 Author

Mrutunjaya Panda
