# 📚 Book Cover Swipe App

A modern, interactive web application that lets users swipe through book covers like a dating app, helping them discover their next favorite read!

## ✨ Features

### 🔐 Simple Login System
- Enter your name to start (no password required)
- Session persists until logout
- Personalized welcome message

### 🎯 Swipe Interface
- **Swipe Right**: Mark as "Interested" 
- **Swipe Left**: Mark as "Not Interested"
- Smooth animations and visual feedback
- Progress tracking (e.g., "3 of 40 books")
- Keyboard shortcuts (Arrow keys, Escape for undo)

### ↩️ Backtrack System
- **Undo Button**: Reverse your last swipe
- **Previous Button**: Go back through history
- Visual feedback for all actions

### 📊 Data Management
- **Activity Logging**: All swipes are recorded with timestamps
- **Editable History**: Change your mind about any book
- **Session Summary**: View your stats at the end
- **Persistent Storage**: Data saved locally in browser

### 🎨 Modern UI
- Responsive design (works on desktop and mobile)
- Beautiful gradient backgrounds
- Card-based interface with smooth animations
- Intuitive touch and mouse controls

## 🚀 Getting Started

1. **Open the App**: Simply open `index.html` in your web browser
2. **Login**: Enter your name and click "Start Swiping"
3. **Swipe Away**: Use mouse/touch to swipe left or right on book covers
4. **Track Progress**: Watch your progress bar and stats
5. **Review History**: View and edit your swipe history anytime

## 📁 File Structure

```
Image_swipe_app/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # All styling
├── js/
│   └── app.js             # Main application logic
├── book_covers_09172025/   # Book cover images
├── user_data/             # User data storage (auto-created)
└── README.md              # This file
```

## 🎮 Controls

### Mouse/Touch
- **Click and Drag**: Swipe cards left or right
- **Click Buttons**: Use action buttons for precise control

### Keyboard
- **Left Arrow**: Swipe left (Not Interested)
- **Right Arrow**: Swipe right (Interested)  
- **Escape**: Undo last swipe

## 📊 Data Storage

- User data is stored locally in the browser
- Each user's swipe history is saved separately
- Data includes: book name, action, timestamp
- Fully editable - change your mind anytime!

## 🔧 Technical Details

- **Frontend**: Pure HTML5, CSS3, JavaScript (no frameworks)
- **Storage**: Browser localStorage
- **Images**: WebP format for optimal performance
- **Responsive**: Mobile-first design approach

## 🎯 How It Works

1. **Login**: Simple name-based authentication
2. **Image Loading**: Dynamically loads book covers from the folder
3. **Swipe Detection**: Calculates swipe direction and threshold
4. **Data Recording**: Logs each action with timestamp
5. **History Management**: Allows editing and backtracking
6. **Session Summary**: Shows statistics and completion status

## 🌟 Future Enhancements

- Book details and descriptions
- Export data to CSV/JSON
- Multiple user profiles
- Book recommendations based on preferences
- Social sharing features

---

**Enjoy discovering your next favorite book! 📖✨**
