# React Image Gallery

A simple and responsive Image Gallery built using **React.js** that fetches images from the [Lorem Picsum API](https://picsum.photos/) using the **Axios** library.

The application displays images in a gallery format with **Previous** and **Next** buttons to navigate between pages. It also shows the current page number, making image browsing simple and interactive.

## 🚀 Features

- Fetches images from the external Lorem Picsum API.
- Uses Axios for making HTTP requests.
- Displays images in a gallery layout.
- Previous and Next buttons for pagination.
- Displays the current page number.
- Uses React `useState` to manage component state.
- Uses React `useEffect` to fetch images when the page changes.
- Simple and user-friendly interface.

## 🛠️ Technologies Used

- **React.js** – Frontend library.
- **JavaScript** – Application logic.
- **Axios** – API requests.
- **CSS** – Styling and layout.
- **Lorem Picsum API** – Provides random images.

## 📡 API Used

This project uses the Lorem Picsum API:

https://picsum.photos/v2/list

The API provides a list of random images that are displayed in the gallery.

## ⚙️ React Hooks Used

### useState
Used to manage:
- Image data.
- Current page number.

### useEffect
Used to fetch images from the API whenever the page number changes.

## 📂 Project Structure

```text
gallery-project/
├── public/
├── src/
|   ├── components/
|   |   └── Card.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 📦 Installation and Setup

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd <project-folder>
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Install Axios:

   ```bash
   npm install axios
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the application in your browser at the URL shown in the terminal.

## 📂 Project Functionality

1. When the application loads, `useEffect` makes an API request using Axios.
2. The fetched images are stored in a state variable using `useState`.
3. Images are displayed in the gallery.
4. Clicking the **Next** button increases the page number and loads the next set of images.
5. Clicking the **Previous** button decreases the page number and loads the previous set of images.
6. The current page number is displayed on the screen.

## 🎯 Learning Outcomes

Through this project, I learned:

- How to fetch data from an external API using Axios.
- How to use React Hooks (`useState` and `useEffect`).
- How to manage state in React.
- How to implement pagination.
- How to dynamically render API data in React.
- How to build a simple interactive image gallery.

## 👨‍💻 Author

Created with ❤️.