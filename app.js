class FlashcardConverter {
    constructor() {
        this.cards = [];
        this.initElements();
        this.attachEventListeners();
    }

    initElements() {
        this.importSection = document.getElementById('importSection');
        this.outputSection = document.getElementById('outputSection');
        this.importText = document.getElementById('importText');
        this.convertBtn = document.getElementById('convertBtn');
        this.backToImportBtn = document.getElementById('backToImport');
        this.cardCount = document.getElementById('cardCount');
        this.outputText = document.getElementById('outputText');
        this.copyBtn = document.getElementById('copyBtn');
        this.downloadBtn = document.getElementById('downloadBtn');
    }

    attachEventListeners() {
        this.convertBtn.addEventListener('click', () => this.convertToCSV());
        this.backToImportBtn.addEventListener('click', () => this.showImportSection());
        this.copyBtn.addEventListener('click', () => this.copyToClipboard());
        this.downloadBtn.addEventListener('click', () => this.downloadCSV());
    }

    convertToCSV() {
        const text = this.importText.value.trim();

        if (!text) {
            alert('Please paste some definitions first!');
            return;
        }

        // Parse the input
        const lines = text.split('\n');
        this.cards = [];

        for (const line of lines) {
            const trimmedLine = line.trim();
            if (!trimmedLine) continue;

            // Split by first colon
            const colonIndex = trimmedLine.indexOf(':');
            if (colonIndex === -1) continue;

            const term = trimmedLine.substring(0, colonIndex).trim();
            const definition = trimmedLine.substring(colonIndex + 1).trim();

            if (term && definition) {
                this.cards.push({ term, definition });
            }
        }

        if (this.cards.length === 0) {
            alert('No valid definitions found. Please use the format: Term: definition');
            return;
        }

        // Generate CSV
        const csv = this.generateCSV();
        this.outputText.value = csv;
        this.cardCount.textContent = `${this.cards.length} card${this.cards.length !== 1 ? 's' : ''} converted`;
        this.showOutputSection();
    }

    generateCSV() {
        // Gimkit format: Tab-separated values (TSV)
        // No header row needed
        let output = '';

        for (const card of this.cards) {
            // Use tabs to separate term and definition
            output += `${card.term}\t${card.definition}\n`;
        }

        return output;
    }

    showImportSection() {
        this.importSection.classList.remove('hidden');
        this.outputSection.classList.add('hidden');
    }

    showOutputSection() {
        this.importSection.classList.add('hidden');
        this.outputSection.classList.remove('hidden');
    }

    async copyToClipboard() {
        try {
            await navigator.clipboard.writeText(this.outputText.value);
            const originalText = this.copyBtn.textContent;
            this.copyBtn.textContent = '✓ Copied!';
            setTimeout(() => {
                this.copyBtn.textContent = originalText;
            }, 2000);
        } catch (err) {
            // Fallback for older browsers
            this.outputText.select();
            document.execCommand('copy');
            alert('CSV copied to clipboard!');
        }
    }

    downloadCSV() {
        const blob = new Blob([this.outputText.value], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'gimkit-flashcards.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// Initialize the app
const app = new FlashcardConverter();
