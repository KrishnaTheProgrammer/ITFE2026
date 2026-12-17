import { Component } from '@angular/core';
import { SentimentService, AnalyzeQuoteResponse } from '../../services/sentiment.service';

@Component({
  selector: 'app-drift-analyzer',
  templateUrl: './drift-analyzer.component.html'
})
export class DriftAnalyzerComponent {
  country = 'Ireland';
  quote = '';
  result: AnalyzeQuoteResponse | null = null;
  loading = false;

  constructor(private sentimentService: SentimentService) {}

  runAnalysis(): void {
    const trimmed = this.quote.trim();
    if (!trimmed || this.loading) return;

    this.loading = true;
    this.sentimentService.analyzeQuote({ quote: trimmed, country: this.country }).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}
