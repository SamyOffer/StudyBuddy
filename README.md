# StudyBuddy - AI Focus Tracker

![Privacy First](https://img.shields.io/badge/Privacy-First-green) ![Local Processing](https://img.shields.io/badge/100%25-Local%20Processing-blue) ![No Data Upload](https://img.shields.io/badge/No%20Data-Upload-orange)

**StudyBuddy** is a privacy-first, AI-powered focus tracker that helps you understand and improve your study sessions using real-time eye tracking and attention analysis. All processing happens locally in your browser - your webcam data never leaves your device.

## 🔐 Privacy & Security

**Your webcam feed NEVER leaves your device.**

- ✅ All AI processing runs locally in your browser
- ✅ No video recordings or screenshots saved
- ✅ No user accounts or sign-up required
- ✅ No analytics or tracking of personal data
- ✅ No data sent to external servers
- ✅ Full control: export or delete your data anytime

**📄 [Privacy Policy](/privacy) | [Terms of Service](/terms)**

## ⚠️ Important Disclaimer

**StudyBuddy is an educational productivity tool, NOT a medical device.**

- This app cannot diagnose ADHD or any medical condition
- Not for clinical, medical, or diagnostic use
- Results are estimates based on computer vision, not medical measurements
- For personal productivity tracking only
- Consult healthcare professionals for medical concerns

## 🚀 Features

### Real-Time Focus Tracking
- **Webcam Analysis**: Uses MediaPipe FaceMesh + Iris tracking for precise facial landmark detection
- **Advanced Eye Gaze Tracking**: Iris-based gaze detection (not just head pose)
- **Blink Detection**: Analyzes eye aspect ratio (EAR) for blink pattern analysis
- **Movement Detection**: Tracks head position and micro-movements for fidgeting analysis
- **Distraction Counting**: Only counts significant distractions (3+ seconds, with cooldown)

### Comprehensive Focus Scoring
The app calculates a real-time Focus Score (0-100) using a weighted formula:
- **50%** - Gaze Stability (time looking at screen)
- **20%** - Movement Level (fidgeting detection)
- **10%** - Blink Patterns (optimal: 12-20 blinks/min)
- **10%** - Posture Score (head and shoulder alignment)
- **10%** - Engagement Score (overall attention indicators)

### Pomodoro Timer Integration
- Full Pomodoro workflow with configurable durations
- Default cycles: 25min focus, 5min break, 15min long break
- Visual integration with focus score gauge
- Audio notifications for session transitions
- Session progress tracking

### Analytics Dashboard
- Daily and weekly focus trends
- Study streak tracking
- Session performance comparisons
- Time-based heatmaps showing study patterns
- Best and worst session analysis

### Privacy First
- **100% Local Processing**: All video analysis happens in your browser using MediaPipe
- **No Video Upload**: Webcam footage never leaves your device
- **No Screenshots**: Video frames are processed and discarded immediately
- **Local Storage Only**: Session metrics stored in browser localStorage
- **No Tracking**: No analytics, cookies, or user tracking
- **Export/Delete**: Full control over your data

**Educational Tool Disclaimer**: StudyBuddy is for productivity tracking only. It is not a medical device and cannot diagnose ADHD or other conditions. Do not use for medical, clinical, or diagnostic purposes.

## 🛠️ Technology Stack

- **Frontend**: Next.js 15, React Server Components, TypeScript
- **Styling**: Tailwind CSS with custom blue/purple gradient theme
- **State Management**: Zustand for global state
- **ML/Computer Vision**: MediaPipe FaceMesh, Holistic, Camera Utils
- **Charts**: Chart.js with react-chartjs-2
- **Storage**: Browser localStorage (no external database required)

## 📋 Prerequisites

- Node.js 18+ and npm
- Modern web browser with webcam support
- Webcam permissions enabled

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Open in Browser

Navigate to [http://localhost:3000](http://localhost:3000)

### 4. Enable Webcam Permissions

When prompted, allow webcam access for the focus tracking to work.

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Main dashboard
│   ├── layout.tsx               # Root layout
│   ├── globals.css              # Global styles
│   ├── analytics/
│   │   └── page.tsx             # Analytics dashboard
│   └── api/
│       └── session/
│           └── route.ts         # Session API endpoint
├── components/
│   ├── Header.tsx               # Navigation header
│   ├── WebcamFeed.tsx           # Webcam video and ML processing
│   ├── FocusGauge.tsx           # Circular focus score gauge
│   ├── PomodoroTimer.tsx        # Pomodoro timer with settings
│   ├── FidgetGraph.tsx          # Real-time movement graph
│   └── SessionSummaryModal.tsx  # Post-session analytics
├── hooks/
│   ├── useFocusTracker.ts       # Main focus tracking logic
│   ├── usePose.ts               # Posture analysis
│   ├── useBlinkDetector.ts      # Blink pattern analysis
│   └── useLocalStorage.ts       # Local storage utilities
├── store/
│   └── sessionStore.ts          # Zustand store for sessions
└── lib/
    ├── math.ts                  # Mathematical utilities
    ├── smoothing.ts             # Signal smoothing functions
    └── scoring.ts               # Focus score calculations
```

## 🧮 Focus Score Algorithm

The focus score uses a scientifically-informed weighted formula:

```typescript
focus_score = 
  0.50 * gaze_stability +
  0.20 * (1 - movement_level) +
  0.10 * blink_normalization +
  0.10 * posture_score +
  0.10 * engagement_score
```

### Key Metrics:

- **Gaze Stability**: Percentage of time looking at screen (±12° tolerance)
- **Blink Rate**: Optimal range 12-20 blinks/min (fatigue <10, stress >25)
- **Movement Level**: Head position changes normalized across session
- **Posture Score**: Head angle and shoulder alignment analysis
- **Engagement**: Face detection continuity and attention indicators

## 🎯 Usage Guide

### Starting a Study Session

1. **Position yourself**: Sit comfortably in front of your webcam
2. **Allow permissions**: Grant webcam access when prompted
3. **Start session**: Click "Start Session" to begin tracking
4. **Study naturally**: The system will monitor your focus automatically

### Understanding Your Scores

- **🟢 70-100**: Excellent focus - keep it up!
- **🟡 40-69**: Good focus with room for improvement
- **🔴 0-39**: Low focus - consider taking a break

### Pomodoro Integration

- Configure your preferred focus/break durations
- Timer automatically tracks your focus score during sessions
- Audio notifications signal when to take breaks
- Long breaks scheduled every 4 cycles (configurable)

### Analytics Insights

- **Daily Trends**: See your focus patterns throughout the week
- **Session Comparison**: Compare your best and worst study sessions
- **Study Streaks**: Track consecutive days of studying
- **Time Heatmap**: Identify your most productive hours

## 🔧 Configuration

### Timer Settings
Access timer settings during a session to customize:
- Focus period duration (default: 25 minutes)
- Short break duration (default: 5 minutes)  
- Long break duration (default: 15 minutes)
- Cycles until long break (default: 4)

### Calibration
The system automatically calibrates to your specific:
- Eye shape and blink patterns
- Head position and movement ranges
- Optimal gaze detection thresholds

## 🛡️ Privacy & Security

StudyBuddy is designed with privacy as a core principle:

- **Local Processing**: All AI analysis happens in your browser using WebAssembly
- **No Server Upload**: Video frames are never transmitted or stored
- **Encrypted Storage**: Local data is stored securely in browser storage
- **Transparent Data**: You can export/import your data anytime
- **Minimal Collection**: Only aggregate statistics are stored

## 🔧 Advanced Features

### Data Export/Import
- Export your study data as JSON for backup
- Import data to restore sessions across devices
- Clear all data option for fresh starts

### Customization Options
- Adjust blink detection sensitivity
- Configure movement detection thresholds
- Calibrate gaze tracking for your setup

## 🚨 Troubleshooting

### Webcam Issues
- **No camera detected**: Check browser permissions and camera connections
- **Poor tracking**: Ensure good lighting and clear view of your face
- **High CPU usage**: Close other applications using the webcam

### Performance Optimization
- Use Chrome or Edge for best MediaPipe performance
- Ensure adequate lighting for better face detection
- Close unnecessary browser tabs while studying

### Common Issues
- **Focus score too low**: Adjust your seating position and camera angle
- **Excessive movement detection**: Minimize background motion and sit still
- **Blink rate warnings**: Take regular eye breaks and check for eye strain

## 🤝 Contributing

StudyBuddy is open to contributions! Areas for improvement:
- Enhanced ML models for better accuracy
- Additional biometric indicators
- Mobile device support
- Cloud sync capabilities (privacy-preserving)

## 📄 License

MIT License - feel free to use and modify for your own study tracking needs.

## 🙏 Acknowledgments

- **MediaPipe**: Google's ML framework for real-time perception
- **Next.js**: React framework for production applications  
- **Tailwind CSS**: Utility-first CSS framework
- **Chart.js**: Beautiful charts for data visualization

## 📚 Documentation

- **[How to Use Guide](/how-to-use)** - Complete guide to using StudyBuddy
- **[Privacy Policy](/privacy)** - How we protect your data
- **[Terms of Service](/terms)** - Usage terms and disclaimers
- **[Setup Instructions](SETUP.md)** - Development setup guide

---

**Happy Studying! 📚✨**

Track your focus, boost your productivity, and achieve your learning goals with StudyBuddy.
