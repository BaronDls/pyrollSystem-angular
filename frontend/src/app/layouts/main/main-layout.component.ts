import { Component } from "@angular/core";
import { RouterOutlet } from '@angular/router';
import { Navbar } from "../../shared/navbar/navbar.component";
import { FooterNavComponent } from "../../shared/footer-nav/footer-nav.component";



@Component({
    templateUrl: './main-layout.component.html',
    imports: [Navbar, FooterNavComponent, RouterOutlet],
})

export class MainLayoutComponent {
    counter = 0;
    increment() {
        this.counter++;
    }
}