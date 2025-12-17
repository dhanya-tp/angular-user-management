import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users: User[] = [
    { id: 1, name: 'John', email: 'john@test.com', role: 'Admin' },
    { id: 2, name: 'Mary', email: 'mary@test.com', role: 'User' }
  ];

  getUsers(): User[] {
    return this.users;
  }

  addUser(user: User) {
    this.users.push({ ...user, id: Date.now() });
  }
}
