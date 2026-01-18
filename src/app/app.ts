import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';

@Component({
selector: 'app-root',
standalone: true,
imports: [RouterOutlet, Navbar],
templateUrl: './app.html', // Ensure you renamed app.component.html to app.html
styleUrl: './app.scss'     // Ensure you renamed app.component.scss to app.scss
})
export class App { } // Class name is now simply App
