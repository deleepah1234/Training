import { Routes } from '@angular/router';
import { UserList } from './Components/user/userList';
import { UserDetails } from './Components/user-details/user-details';

export const routes: Routes = [
    {path: '', redirectTo: 'users', pathMatch: 'full'},
    {path: 'users', component: UserList},
    {path: 'users/:id', component: UserDetails}
];
