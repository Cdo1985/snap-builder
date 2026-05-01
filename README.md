# Snap Builder for X.com

Build interactive Snaps with 14 blocks, 8 templates, drag‑drop, live preview. Deploy to a short URL and share as an interactive X Card.

## Features

- **14 Interactive Blocks**: Header, Text, Link, Share, Image, Music, Artist, Poll, Bar Chart, Toggle, Slider, Switch, Progress, Divider
- **8 Pre-built Templates**: Fan Vote, Music Drop, Fundraiser, Event RSVP, Top of Week, Two Truths and a Lie, Member Welcome, Quick Poll
- **Drag & Drop Interface**: Reorder blocks easily with @dnd-kit
- **Live Preview**: See changes in real-time
- **X.com Integration**: Post directly to X with Twitter OAuth 2.0
- **Deploy**: Generate short URLs for sharing
- **Responsive Design**: Works on all devices
- **Dark/Light Themes**: Choose your preferred theme
- **Confetti Effects**: Add celebration animations

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Drag & Drop**: @dnd-kit
- **Charts**: Chart.js with react-chartjs-2
- **Authentication**: NextAuth.js with Twitter Provider
- **Notifications**: react-hot-toast
- **State Management**: Zustand
- **Deployment**: Vercel

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```
4. Fill in your Twitter API credentials in `.env.local`:
   ```
   TWITTER_CLIENT_ID=your_twitter_client_id
   TWITTER_CLIENT_SECRET=your_twitter_client_secret
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your_nextauth_secret
   ```
5. Run the development server:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

Create a `.env.local` file in the root directory:

```env
TWITTER_CLIENT_ID=your_twitter_client_id
TWITTER_CLIENT_SECRET=your_twitter_client_secret
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your_nextauth_secret
```

## Twitter API Setup

1. Go to [Twitter Developer Portal](https://developer.twitter.com/)
2. Create a new app
3. Enable OAuth 2.0
4. Set callback URL: `http://localhost:3000/api/auth/callback/twitter`
5. Copy your Client ID and Client Secret to your `.env.local`

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/snap-builder-for-x)

## Usage

1. **Choose a Template**: Start with one of 8 pre-built templates or create from scratch
2. **Add Blocks**: Click on block types in the palette to add them
3. **Customize**: Edit block properties in the canvas
4. **Preview**: See your changes in the live preview panel
5. **Deploy**: Generate a short URL to share your Snap
6. **Share on X**: Post directly to X.com with one click

## Block Types

- **Header**: Text headers (h1-h6)
- **Text**: Paragraph content
- **Link**: Clickable links
- **Share**: Social share buttons
- **Image**: Display images
- **Music**: Audio player
- **Artist**: Artist information
- **Poll**: Interactive polls with results
- **Bar Chart**: Data visualization
- **Toggle**: On/off switches
- **Slider**: Range inputs
- **Switch**: Toggle switches
- **Progress**: Progress bars
- **Divider**: Visual separators

## Templates

1. **Fan Vote**: Sports polls with confidence sliders
2. **Music Drop**: New music releases with artist info
3. **Fundraiser**: Campaign progress with donation links
4. **Event RSVP**: Event attendance polls
5. **Top of Week**: Weekly data charts
6. **Two Truths and a Lie**: Interactive game
7. **Member Welcome**: Community onboarding
8. **Quick Poll**: Simple opinion polls

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or need help, please open an issue on GitHub.
