import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private apiKey = '226c69f0'; // 🔑 Replace with your OMDb API key
  private apiUrl = 'https://www.omdbapi.com/';

  constructor(private http: HttpClient) {}

  // 🔍 Search movies by title
  searchMovies(searchTerm: string): Observable<any> {
    const url = `${this.apiUrl}?s=${encodeURIComponent(searchTerm)}&apikey=${this.apiKey}`;
    return this.http.get<any>(url);
  }

  // 🎬 Get movie details by IMDb ID
  getMovieDetails(id: string): Observable<any> {
    const url = `${this.apiUrl}?i=${id}&apikey=${this.apiKey}`;
    return this.http.get<any>(url);
  }
}
