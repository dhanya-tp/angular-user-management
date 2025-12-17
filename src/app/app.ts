import { Component } from '@angular/core';
import { UserFormComponent } from './components/user-form/user-form';
import { UserListComponent } from './components/user-list/user-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserFormComponent, UserListComponent],
  templateUrl: './app.html'
})
export class AppComponent {}
