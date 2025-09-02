# ErasmusPanel

A modern web-based scraper for discovering Erasmus+ projects from Turkish organizations. This application helps students and youth workers find youth exchange programs, volunteering opportunities, and educational projects across Europe.

## 🎯 Features

- **Real-time Scraping**: Automatically scrapes current Erasmus+ projects from trusted Turkish sources
- **Multiple Sources**: Gathers data from yurtdisibileti.com and eplusturkiye.org
- **Professional Display**: Clean, modern interface showing project details, countries, deadlines, and categories
- **CORS Handling**: Uses multiple proxy services to bypass CORS restrictions
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **No Random Data**: Only displays verified information extracted from actual project titles

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/mehmetkahya0/ErasmusPanel.git
   cd ErasmusPanel
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - No server setup required - runs entirely client-side

3. **Start discovering projects**
   - Click the "⚡ Hızlı Yenile" button to refresh project listings
   - Browse through current Erasmus+ opportunities

## 📋 Project Structure

```
ErasmusPanel/
├── index.html          # Main HTML page
├── main.js            # Core application logic and scraping functionality
├── style.css          # Modern, responsive styling
├── package.json       # Project metadata
└── README.md          # This file
```

## 🛠️ How It Works

### Scraping Process
1. **Source Selection**: Targets reliable Turkish Erasmus+ websites
2. **Content Fetching**: Uses CORS proxies to access cross-origin content
3. **Data Extraction**: Parses HTML to extract project titles, links, and metadata
4. **Country Detection**: Identifies project countries from title keywords
5. **Categorization**: Automatically categorizes projects (Youth Exchange, Training Course, etc.)

### Data Sources
- **Yurtdışı Bilet**: Turkish travel and education platform
- **E+ Türkiye**: Official Erasmus+ Turkey portal

## 🎨 Interface Features

- **Project Cards**: Each project displayed in a clean card format
- **Metadata Display**: Shows source, country, date, deadline, and category
- **Direct Links**: Click to view full project details on original sites
- **Loading States**: Visual feedback during scraping operations
- **Error Handling**: Graceful fallbacks when scraping fails

## 🔧 Technical Details

### Browser Compatibility
- Modern browsers with ES6+ support
- Requires internet connection for live scraping
- No external dependencies for core functionality

### Scraping Strategy
- Multiple fallback mechanisms for reliable data retrieval
- Intelligent retry logic with exponential backoff
- Demo content fallback when live scraping unavailable

### Security & Ethics
- Respects robots.txt and website terms of service
- Uses public proxy services for CORS bypass
- No data storage or user tracking
- Client-side only - no server backend

## 📝 Development

### Adding New Sources
To add a new Erasmus+ website to scrape:

1. Add the site configuration to the `CONFIG.sites` array in `main.js`:
```javascript
{
    name: 'New Source',
    url: 'https://example.com/erasmus/',
    selectors: ['h2 a', '.project-title a'],
    keywords: ['Erasmus', 'Youth', 'Exchange']
}
```

2. Update the `getDemoContent()` method with sample HTML structure

### Customization
- Modify `style.css` for visual changes
- Update country mappings in `extractCountryFromTitle()`
- Add new project categories in `categorizeProject()`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source. Please respect the terms of service of scraped websites and use responsibly.

## ⚠️ Disclaimer

This tool is for educational and informational purposes only. Always verify project details directly from official sources before applying. The developers are not responsible for the accuracy or availability of scraped content.

## 📞 Support

For questions or issues:
- Open an issue on GitHub
- Check the browser console for error messages
- Ensure you have a stable internet connection

---

**Built with ❤️ for the Erasmus+ community**</content>
<parameter name="filePath">/Users/mehmetkahya/Desktop/ErasmusPanel/README.md
