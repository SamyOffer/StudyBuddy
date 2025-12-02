# StudyBuddy Public Deployment Checklist

## Legal & Privacy
- [ ] Add Privacy Policy page
  - Explain camera usage (local-only, no uploads)
  - Mention localStorage usage
  - State no personal data collected
  
- [ ] Add Terms of Service
  - Disclaimer: Educational/productivity tool only
  - No medical/diagnostic claims
  - No warranty for accuracy
  
- [ ] Add visible "Privacy First" badge
  - "Your webcam data never leaves your device"
  - "100% local processing"

## Technical
- [ ] Add browser compatibility check
  - Detect Safari/older browsers
  - Show warning if WebGL not supported
  
- [ ] Add error boundaries
  - Graceful fallback if MediaPipe fails
  - Manual timer mode if camera unavailable
  
- [ ] Performance optimizations
  - Add frame rate limiter option
  - Add "low performance mode"
  - Show CPU usage warning on slow devices
  
- [ ] Self-host MediaPipe (optional)
  - Download MediaPipe files
  - Serve from your domain
  - More reliable than CDN

## User Experience
- [ ] Add onboarding/tutorial
  - Explain how eye tracking works
  - Show example session
  - Guide through first use
  
- [ ] Add FAQ page
  - "Is my camera data uploaded?" → No
  - "What browsers work best?" → Chrome, Edge, Firefox
  - "Why does it need camera access?" → For focus tracking
  
- [ ] Add feedback mechanism
  - Contact form or GitHub issues
  - Bug reports
  
- [ ] Add "About" page
  - How it works (MediaPipe explanation)
  - Open source attribution
  - Your contact info

## Security
- [ ] Add Content Security Policy headers
- [ ] Enable HTTPS only (Vercel does this automatically)
- [ ] Add rate limiting if you add any APIs later
- [ ] Regular dependency updates

## Testing
- [ ] Test on multiple browsers
  - Chrome ✓
  - Firefox
  - Safari
  - Edge
  
- [ ] Test on mobile devices
  - iOS Safari
  - Android Chrome
  
- [ ] Test with camera permissions denied
- [ ] Test with slow internet (MediaPipe CDN loading)
- [ ] Test localStorage full scenario

## Analytics (Optional)
- [ ] Add privacy-friendly analytics (Plausible, Fathom)
  - No cookies
  - No personal data
  - Aggregate stats only
  
- [ ] Track only:
  - Page views
  - Session count (not content)
  - Browser types
  - Error rates

## Launch
- [ ] README with setup instructions
- [ ] Screenshots/demo video
- [ ] Clear description on landing page
- [ ] Social media preview card
- [ ] Submit to productivity tool directories

## Post-Launch Monitoring
- [ ] Set up error logging (Sentry free tier)
- [ ] Monitor CDN uptime
- [ ] Check browser console for user errors
- [ ] Gather user feedback

## Nice to Have
- [ ] Dark/light mode toggle (you have in settings!)
- [ ] Keyboard shortcuts
- [ ] Export stats as CSV
- [ ] Comparison charts between sessions
- [ ] Goals/streaks feature
