import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MovieService } from '../core/movie.service';

@Component({
  selector: 'app-movie-list',
  standalone: true, // standalone component (no app.module.ts needed)
  imports: [CommonModule], // needed for *ngFor, *ngIf
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.css'],
})
export class MovieListComponent {
  movies: any[] = [];
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const searchTerm = params['q'];
      if (searchTerm) {
        this.movieService.searchMovies(searchTerm).subscribe({
          next: (data: any) => {
            // 🔍 Debug log for checking raw API response
            console.log('OMDb API Response:', data);

            if (data.Response === 'True') {
              this.movies = data.Search;
              this.errorMessage = '';
            } else {
              this.movies = [];
              this.errorMessage = 'No movies found!';
            }
          },
          error: (err) => {
            console.error('API Error:', err); // log error in console
            this.errorMessage = 'Something went wrong';
          },
        });
      }
    });
  }

  goToDetail(id: string) {
    this.router.navigate(['/movie', id]);
  }
}
