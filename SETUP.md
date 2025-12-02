# StudyBuddy - Setup Instructions

## 📋 Prerequisites

Before you can run StudyBuddy, make sure you have the following installed:

- **Node.js 18+**: Download from [https://nodejs.org/](https://nodejs.org/)
- **npm**: Comes with Node.js installation
- **Modern Web Browser**: Chrome, Firefox, Safari, or Edge (latest versions)
- **Webcam**: Built-in or external webcam with driver support

## 🚀 Installation Steps

### 1. Install Dependencies

Navigate to the project directory and install all required packages:

```bash
npm install
```

This will install:
- Next.js 15 and React 18
- MediaPipe packages for ML processing
- Tailwind CSS for styling
- Zustand for state management  
- Chart.js for analytics visualization
- TypeScript and development tools

### 2. Run the Development Server

Start the Next.js development server:

```bash
npm run dev
```

The application will be available at:
```
http://localhost:3000
```

### 3. Enable Webcam Permissions

When you first visit the application:

1. **Browser Permission Prompt**: Your browser will ask for camera access
2. **Click "Allow"**: Grant permission for StudyBuddy to access your webcam
3. **Verify Camera**: You should see your video feed in the left panel

#### Troubleshooting Camera Permissions:

**Chrome/Edge:**
- Click the camera icon in the address bar
- Select "Always allow" for this site
- Refresh the page if needed

**Firefox:**
- Click the shield icon in the address bar  
- Go to Permissions > Camera > Allow
- Refresh the page

**Safari:**
- Safari > Preferences > Websites > Camera
- Find your localhost entry and set to "Allow"

### 4. Verify Installation

Once the server is running and camera permissions are enabled:

1. **Check Video Feed**: Your webcam feed should appear in the dashboard
2. **Face Detection**: You should see facial landmarks overlaid on your video
3. **Focus Score**: The gauge should display a focus score (may start at 0)
4. **Start Session**: Click "Start Session" to begin focus tracking

## 🛠️ Production Build

To build for production:

```bash
npm run build
npm start
```

## 🎯 First Use Guide

### Initial Setup:

1. **Position Your Camera**: 
   - Sit approximately 2-3 feet from your webcam
   - Ensure your face is well-lit and clearly visible
   - Camera should be at eye level or slightly above

2. **Calibration Period**:
   - The system automatically calibrates to your face during the first few minutes
   - Try to maintain natural eye movements and blink patterns
   - Avoid excessive head movements initially

3. **Test Focus Tracking**:
   - Look at your screen - the gaze indicator should turn green
   - Look away - it should turn red and affect your focus score
   - Blink normally - the system will track your blink rate

### Camera Requirements:

- **Resolution**: Minimum 640x480, recommended 720p or higher
- **Frame Rate**: 30fps recommended for smooth tracking
- **Lighting**: Good ambient lighting, avoid backlighting
- **Stability**: Keep camera steady (use laptop built-in or stable mount)

## 🔧 Configuration Options

### Pomodoro Timer Settings:
- Access via the Settings button in the timer component
- Adjust focus/break durations to your preference
- Configure cycles until long break

### Performance Tuning:
- **High CPU Usage**: Lower camera resolution in browser settings
- **Slow Tracking**: Ensure good lighting and close other apps
- **Accuracy Issues**: Recalibrate by reloading the page

## 🐛 Common Issues & Solutions

### "Camera Not Found"
- Check that your camera is connected and not used by other apps
- Restart browser and try again
- Try a different browser

### "Face Not Detected"
- Improve lighting conditions
- Move closer to camera (within 2-4 feet)
- Remove glasses if causing detection issues
- Ensure face is centered in camera view

### "Poor Focus Tracking"
- Sit still for initial calibration period
- Maintain consistent head position
- Ensure camera is stable and at appropriate height

### "High Resource Usage"
- Close other tabs and applications
- Use latest browser version for optimal performance
- Consider lowering camera resolution if needed

## 🔒 Privacy Notes

StudyBuddy processes all video data locally in your browser:
- **No Upload**: Video never leaves your device
- **Local Processing**: All AI analysis happens on your computer
- **Secure Storage**: Only aggregate metrics stored in browser localStorage
- **No Account Required**: No sign-up or personal data collection

## 📞 Support

If you encounter issues:

1. Check this setup guide first
2. Verify camera permissions and functionality
3. Try different browsers (Chrome/Edge work best)
4. Ensure adequate lighting and camera positioning
5. Check browser console for error messages

## 🎉 You're Ready!

Once setup is complete, you can:
- ✅ Start focus tracking sessions
- ✅ Use the Pomodoro timer
- ✅ View analytics and insights
- ✅ Export your study data
- ✅ Track your focus improvement over time

Happy studying! 📚✨
