import { Component } from '@angular/core';
import { DUMMY_USERS } from './data/dummy-users';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectedUserId?: string;
  showAddTask = false;

  get selectedUser() {
    if (!this.selectedUserId) return undefined;
    return this.users.find((user) => user.id === this.selectedUserId);
  }

  onUserSelected(id: string) {
    this.selectedUserId = id;
  }
}
