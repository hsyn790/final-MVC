import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { RegisterComponent } from '../components/register/register.component';
import { UpdateComponent } from '../components/update/update.component';
import { MemberComponent } from '../components/member/member.component';
import { DeleteComponent } from '../components/delete/delete.component';
import { HttpClient } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, RegisterComponent,
    MemberComponent, UpdateComponent, 
    DeleteComponent, MatButtonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'client';
}
