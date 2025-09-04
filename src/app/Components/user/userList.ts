import { Component, OnInit } from '@angular/core';
import { UserDetailsService } from '../../Services/user-details.service';
import { User } from '../../Interface/user';
import { ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user',
  templateUrl: './userList.html',
  styleUrl: './userList.css',
  imports: [CommonModule, FormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatProgressSpinnerModule
  ]
})

export class UserList implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  searchTerm: string = '';

  constructor(private userService: UserDetailsService, private cdr: ChangeDetectorRef) { }
  ngOnInit(): void {  
    this.userService.getAllUsers().subscribe((data: User[]) => {
      this.users = data;
      this.filteredUsers = data;
      this.cdr.detectChanges();
    });
  }

  search() {
    this.filteredUsers = this.users.filter(data =>
      data.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
  }
}
