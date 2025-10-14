import { Component, inject, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { Router, RouterLink } from '@angular/router';

/**
 * @summary Page displayed when a requested route is not found.
 * @author Tu Nombre y Apellido
 */
@Component({
  selector: 'app-page-not-found',
  standalone: true,
  imports: [TranslateModule, MatButtonModule, RouterLink],
  templateUrl: './page-not-found.html',
})
export class PageNotFound implements OnInit {
  invalidPath = '';
  private router = inject(Router);

  ngOnInit(): void {
    this.invalidPath = this.router.url;
  }
}
