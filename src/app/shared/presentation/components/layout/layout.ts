import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterOutlet } from '@angular/router'; // <--- IMPORTANTE
import { TranslateModule } from '@ngx-translate/core';
import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    RouterLink,       // <--- AÑADIDO
    RouterOutlet,     // <--- AÑADIDO
    TranslateModule,
    LanguageSwitcher
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {
  logoUrl = 'https://logo.clearbit.com/firststudentinc.com';
  // No hay propiedad 'options', por eso la eliminamos del HTML
}
