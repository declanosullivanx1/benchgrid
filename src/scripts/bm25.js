// Benchgrid In-Memory Okapi BM25 Search Engine
// UUIDv7: 01a2a519-c820-7b98-b9bd-c060726e6a0a
// SemVer: 10.0.0
// Timestamp: 2026-12-23T22:51:00Z

const STOPWORDS = new Set(['a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'in', 'is', 'it', 'of', 'on', 'that', 'the', 'to', 'with']);

export class BM25Engine {
  constructor(entries, k1 = 1.2, b = 0.75) {
    this.k1 = k1;
    this.b = b;
    this.entries = entries;
    this.docLengths = [];
    this.avgDocLength = 0;
    this.invertedIndex = new Map();
    this.docFrequencies = new Map();
    this.buildIndex();
  }

  tokenize(text) {
    if (!text) return [];
    return text.toLowerCase()
      .replace(/[^a-z0-9_-]/g, ' ')
      .split(/\s+/)
      .filter(t => t.length > 1 && !STOPWORDS.has(t));
  }

  buildIndex() {
    let totalTokens = 0;
    for (let i = 0; i < this.entries.length; i++) {
      const entry = this.entries[i];
      const nameTokens = this.tokenize(entry.name);
      const summaryTokens = this.tokenize(entry.summary);
      const fitTokens = this.tokenize(entry.audienceFit.endUser + ' ' + entry.audienceFit.soloDev);

      // Weighted tokens: name x2, summary x1, fit x1
      const docTokens = [...nameTokens, ...nameTokens, ...summaryTokens, ...fitTokens];
      this.docLengths.push(docTokens.length);
      totalTokens += docTokens.length;

      const termCounts = new Map();
      for (const t of docTokens) {
        termCounts.set(t, (termCounts.get(t) || 0) + 1);
      }

      for (const [term, freq] of termCounts.entries()) {
        if (!this.invertedIndex.has(term)) {
          this.invertedIndex.set(term, new Map());
        }
        this.invertedIndex.get(term).set(i, freq);
        this.docFrequencies.set(term, (this.docFrequencies.get(term) || 0) + 1);
      }
    }
    this.avgDocLength = this.entries.length > 0 ? (totalTokens / this.entries.length) : 0;
  }

  search(query, limit = 12) {
    const queryTokens = this.tokenize(query);
    if (queryTokens.length === 0) {
      return this.entries.map((entry, idx) => ({ entry, score: 0, index: idx }));
    }

    const scores = new Map();
    const N = this.entries.length;

    for (const term of queryTokens) {
      const postings = this.invertedIndex.get(term);
      if (!postings) continue;

      const df = this.docFrequencies.get(term) || 0;
      const idf = Math.log((N - df + 0.5) / (df + 0.5) + 1);

      for (const [docIdx, tf] of postings.entries()) {
        const len = this.docLengths[docIdx] || 1;
        const num = tf * (this.k1 + 1);
        const denom = tf + this.k1 * (1 - this.b + this.b * (len / this.avgDocLength));
        const score = idf * (num / denom);
        scores.set(docIdx, (scores.get(docIdx) || 0) + score);
      }
    }

    const ranked = Array.from(scores.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([docIdx, score]) => ({ entry: this.entries[docIdx], score, index: docIdx }));

    return ranked.slice(0, limit);
  }
}
