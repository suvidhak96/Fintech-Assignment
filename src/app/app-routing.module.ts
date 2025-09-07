import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Screen1Component } from './components/screen1/screen1.component';
import { Screen2Component } from './components/screen2/screen2.component';
import { HeaderComponent } from './components/header/header.component';

const routes: Routes = [
  // {path: '', redirectTo: 'header', pathMatch: 'full'},
  // {path:'header',component:HeaderComponent},
  // {path:'screen1',component:Screen1Component},
  // {path:'screen2',component:Screen2Component}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
