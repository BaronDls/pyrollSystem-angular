import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main/main-layout.component';
import { CalendarPageComponent } from './modules/calendar/pages/calendar-page.component';
export const routes: Routes = [
    {
        path: '', component: MainLayoutComponent,
        children: [{
            path: 'calendar',
            component: CalendarPageComponent
        }]
    },
];
