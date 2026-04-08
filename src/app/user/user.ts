import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UserInterface } from './user.model';
import { Card } from "../shared/card/card";

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  @Input({ required: true }) selected!: boolean;
  @Input({ required: true }) user!: UserInterface;
  @Output() userSelect = new EventEmitter();

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  onSelectUser() {
    this.userSelect.emit(this.user.id);
  }

}
