import { Component } from '@angular/core';
interface NavItem {
  icon: string;
  label: string;
  route: string;
}

@Component({
  selector: 'app-footer-nav',
  templateUrl: './footer-nav.component.html',
})
export class FooterNavComponent {
  navItems: NavItem[] = [
    { icon: 'home.svg', label: 'Inicio', route: '/home' },
    { icon: 'paint.svg', label: 'Pintar', route: '/paint' },
    { icon: 'calculate.svg', label: 'Calcular', route: '/calendar' },
    { icon: 'shift.svg', label: 'Turnos', route: '/shift' },
    { icon: 'cloud.svg', label: 'Guardar', route: '/save' },
  ];
}
