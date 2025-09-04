import { Injectable } from '@angular/core';
import { environment as prodenv } from '../../../Environment/prod';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../Interface/user';

@Injectable({
  providedIn: 'root'
})
export class UserDetailsService {
  private apiUrl = `${prodenv.baseUrl}/users`;
  constructor(private http:HttpClient) { }

  getAllUsers() : Observable<User[]>{
    return this.http.get<User[]>(this.apiUrl);
  }

  getUserById(id: number) : Observable<User>{
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }
}
