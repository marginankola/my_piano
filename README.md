# 🎹 Virtual Piano - Interactive Digital Instrument

A feature-rich, web-based virtual piano application built with React that provides an authentic piano playing experience with advanced recording, metronome, and instrument capabilities.

## ✨ Features

### 🎵 **Core Piano Functionality**

- **Full 88-key piano keyboard** with realistic sound reproduction
- **Multiple instrument sounds** including acoustic grand piano and 100+ SoundFont instruments
- **Keyboard controls** - Use your computer keyboard to play notes
- **Real-time audio processing** with reverb effects for authentic sound

### 🎙️ **Recording & Playback**

- **High-quality audio recording** with countdown timer
- **Recording management** - Save, organize, and replay your performances
- **Local storage** using IndexedDB for persistent recordings
- **Export functionality** for sharing your music

### 🎯 **Practice Tools**

- **Built-in metronome** with tempo range from 40-208 BPM
- **Visual tempo indicators** with musical tempo markings (grave, largo, allegro, etc.)
- **Practice notepad** to track your playing sequences
- **History tracking** for your practice sessions

### 🎨 **Customization Options**

- **Display modes** - Choose between key labels and note names
- **Instrument selection** - Browse and search through extensive instrument library
- **Beautiful UI** with vintage-inspired design elements

### 🔧 **Advanced Features**

- **Real-time audio effects** with reverb processing
- **MIDI note mapping** for precise note control
- **Performance optimization** with efficient audio handling
- **Cross-browser compatibility**

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Local Development Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/marginankola/my_piano.git
   cd my_piano
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to start playing!

## 🎮 How to Use

### **Playing the Piano**

1. **Keyboard Controls**: Use your computer keyboard to play notes

   - White keys: Q, W, E, R, T, Y, U, I, O, P, Z, X, C, V, B, N, M, and other symbols
   - Black keys: 2, 3, 4, 6, 7, 9, 0, a, d, f, h, j, k

2. **Mouse/Touch**: Click or tap on piano keys for mobile devices

### **Recording Your Performance**

1. Click the **Record** button in the toolbar
2. Wait for the 3-second countdown
3. Play your music using keyboard or mouse
4. Click **Stop** to end recording
5. Save your recording as ogg file

### **Using the Metronome**

1. Click the **Metronome** button
2. Adjust tempo by dragging the slider (40-208 BPM)
3. Click **Start** to begin the metronome
4. Use the tempo markings for musical guidance

### **Changing Instruments**

1. Click the **Instruments** button
2. Browse through the instrument library
3. Use the search function to find specific instruments
4. Click on an instrument to select it

### **Practice Notepad**

1. Your played notes automatically appear in the notepad
2. Save practice sequences for later reference
3. Access your practice history
4. Clear notes to start fresh

## 🎯 Key Technologies

- **React 18** - Modern React with hooks and functional components
- **Web Audio API** - High-quality audio processing
- **smplr** - Professional audio library for instrument sounds
- **Dexie.js** - IndexedDB wrapper for local storage
- **CSS3** - Modern styling with animations and responsive design

## 🎨 Design Features

- **Vintage aesthetic** with wood textures and classic design elements
- **Smooth animations** and transitions
- **Intuitive user interface** with clear visual feedback
- **Accessibility considerations** for inclusive design

## 🔧 Configuration

### Audio Settings

- **Sample Rate**: 44.1kHz
- **Buffer Size**: Optimized for low latency
- **Effects**: Built-in reverb with adjustable parameters

### Performance Options

- **Audio Context**: Web Audio API with fallbacks
- **Memory Management**: Efficient audio resource handling
- **Lazy Loading**: Instruments load on-demand

---

**Made with ❤️ for music lovers everywhere**

_Start creating beautiful music today with your virtual piano!_
