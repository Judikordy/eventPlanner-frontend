import { Routes } from '@angular/router';
import { Signup } from './components/signup/signup';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { EventCreate } from './components/event-create/event-create';

export const routes: Routes = [
  { path: 'signup', component: Signup },
  { path: '', redirectTo: '/signup', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard', component: Dashboard},
  { path: 'events', component: EventCreate}
  
];