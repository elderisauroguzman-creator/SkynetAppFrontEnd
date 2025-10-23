import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  imports: [RouterOutlet, RouterModule, CommonModule],
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  public user = JSON.parse(localStorage.getItem("user") || '{}');
  public currentYear: number = new Date().getFullYear(); // ✅ valor asignado

  constructor(private router: Router) {}

  ngOnInit(): void {
    console.log(this.user);
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
