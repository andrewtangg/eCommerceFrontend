import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
selector: 'app-navbar',
standalone: true,
imports: [RouterLink],
templateUrl: './navbar.html', // Pointing to renamed file
styleUrl: './navbar.scss'     // Pointing to renamed file
})
export class Navbar {
cartCount = 0;
}
