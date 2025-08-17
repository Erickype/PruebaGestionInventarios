import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MenuItem } from 'primeng/api';
import { Menubar } from 'primeng/menubar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menubar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('gestionInventariosUI');
   items: MenuItem[] | undefined;

    ngOnInit() {
        this.items = [
            {
                label: 'Productos',
                icon: 'pi pi-warehouse',
                routerLink: 'products-list'
            },
            {
                label: 'Transacciones',
                icon: 'pi pi-shopping-bag',
                routerLink: 'transactions-list'
            },
        ]
    }
}
