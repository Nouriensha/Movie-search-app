import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router} from '@angular/router';

@Component({
  selector: 'app-movie-search',
  templateUrl: './movie-search.component.html',
  styleUrl: './movie-search.component.css',
  imports:[FormsModule]
})

export class MovieSearchComponent {
  searchTerm ='';

  constructor(private router: Router){}

  onSearch(){
    if(!this.searchTerm.trim()) return;

    this.router.navigate(['/movies'],{queryParams:{q:this.searchTerm}});
  }

}
