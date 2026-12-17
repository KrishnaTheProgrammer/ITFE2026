import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AnalyzeQuotePayload {
  quote: string;
  country: string;
  stage?: string;
}

export interface AnalyzeQuoteResponse {
  country: string;
  stage: string;
  score: number;
  label: string;
  aspect: string;
  tropeWarning: string;
}

@Injectable({
  providedIn: 'root'
})
export class SentimentService {
  private readonly apiUrl = 'http://127.0.0.1:8000/api/analyze';

  constructor(private http: HttpClient) {}

  analyzeQuote(payload: AnalyzeQuotePayload): Observable<AnalyzeQuoteResponse> {
    return this.http.post<AnalyzeQuoteResponse>(this.apiUrl, payload);
  }
}
