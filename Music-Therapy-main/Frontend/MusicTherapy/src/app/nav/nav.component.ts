import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {
  authenticated = false;

  constructor(private http: HttpClient, private router: Router) {
    // Listen for route changes and check authentication
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.checkAuth();
      }
    });
  }

  ngOnInit(): void {
    this.checkAuth();
  }

  checkAuth() {
    this.http.get('http://localhost:5001/api/userDetails', { withCredentials: true })
      .subscribe({
        next: (user: any) => {
          // Optionally check for a property, e.g. user.email
          this.authenticated = !!user && !!user.email;
        },
        error: () => this.authenticated = false
      });
  }

  logout() {
    // Optionally call your backend logout endpoint here
    this.http.post('http://localhost:5001/api/logout', {}, { withCredentials: true })
      .subscribe({
        next: () => {
          this.authenticated = false;
          this.router.navigate(['/login']);
        },
        error: () => {
          this.authenticated = false;
          this.router.navigate(['/login']);
        }
      });
  }
}
