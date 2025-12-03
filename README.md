# Gimkit Flashcard Converter

A simple web tool to convert your term-definition pairs into Gimkit-compatible format. Handles large datasets (100,000+ characters) with ease.

## Features

- Convert definitions from `Term: definition` format to Gimkit TSV format
- Support for massive datasets (100,000+ characters)
- One-click copy to clipboard
- Download as .txt file for easy import
- Clean Protoss-themed UI

## Usage

1. Open `index.html` in your browser
2. Paste your definitions in the format: `Term: definition` (one per line)
   ```
   Red: a color
   Blue: the color of the sky
   Green: the color of grass
   ```
3. Click "Convert to CSV"
4. Copy the output or download the file
5. Import into Gimkit (File → Import)

## Live Demo

Host this on GitHub Pages:
1. Push to GitHub
2. Go to Settings → Pages
3. Deploy from main branch
4. Access at `https://yourusername.github.io/repo-name`

## Tech Stack

Pure HTML, CSS, and JavaScript - no dependencies, no build process.

## License

Free to use and modify.
