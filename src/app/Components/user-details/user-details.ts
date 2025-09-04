import { Component, OnInit } from '@angular/core';
import { User } from '../../Interface/user';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UserDetailsService } from '../../Services/user-details.service';
import { ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-details',
  imports: [RouterModule, CommonModule],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css'
})
export class UserDetails implements OnInit {
  user: User | null = null;
  constructor(private readonly cdr: ChangeDetectorRef, private route: ActivatedRoute, private userService: UserDetailsService) { }
  
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const userId = +params.get('id')!;
      this.userService.getUserById(userId).subscribe(User => {
        this.user = User;
        this.cdr.detectChanges();
      });
    });
  }
}
