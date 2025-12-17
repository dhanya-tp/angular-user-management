import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users$ = new BehaviorSubject<User[]>([
    { id: 1, name: 'John', email: 'john@test.com', role: 'Admin' },
    { id: 2, name: 'Mary', email: 'mary@test.com', role: 'User' }
  ]);

  getUsers() {
    return this.users$.asObservable();
  }

  addUser(user: User) {
    const currentUsers = this.users$.value;
    this.users$.next([...currentUsers, { ...user, id: Date.now() }]);
  }
}
