# Symphony - Premium Web Audio Workstation

Symphony is a high-performance, mobile-responsive musical instrument application built with React and Tone.js. It features a suite of studio-quality instruments with low-latency audio synthesis and a stunning, glassmorphism-inspired interface.

## 🎵 Features

-   **Premium Instruments**:
    -   **Grand Piano**: 8-key layout with accurate black key positioning and polyphonic synthesis.
    -   **Acoustic Guitar**: 6-string interface with a custom triangle-pluck synthesis engine for warm, melodic tones.
    -   **Drum Kit**: 16-pad drum machine featuring Kick, Snare, HiHats, and percussion.
    -   **Violin**: Expressive bowed string synthesis with sustain control.
-   **Audio Engine**: Custom-built using `Tone.js` with `interactive` latency hints for immediate response.
-   **Visualizer**: Real-time waveform analysis and visualization.
-   **Responsive Design**: Fully optimized for mobile touches and desktop clicks.
-   **Aesthetics**: 
    -   High-density pattern overlays.
    -   Smooth transitions and micro-animations.
    -   Modern, geometric logo design.

## 🛠 Tech Stack

-   **Frontend**: React 18 (via CDN for simplicity)
-   **Styling**: Tailwind CSS + Custom CSS Animations
-   **Audio**: Tone.js (Web Audio API wrapper)
-   **Build Tool**: Zero-config setup (Static HTML/JS)

## 🚀 Getting Started

No build process required! This is a static web application.

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/yourusername/symphony.git
    cd symphony
    ```

2.  **Run Locally**:
    You can use any static file server.
    -   **Python**:
        ```bash
        python3 -m http.server 8000
        ```
    -   **Node (http-server)**:
        ```bash
        npx http-server .
        ```

3.  **Open in Browser**:
    Navigate to `http://localhost:8000`

## 📱 Mobile Support

Symphony is designed with "touch-action: none" to prevent scrolling and zooming while playing instruments. Add it to your home screen for the best full-screen experience (PWA-ready meta tags included).

## 📄 License

MIT License. Feel free to use and modify!
