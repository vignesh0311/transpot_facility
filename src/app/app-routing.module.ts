import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddRideComponent } from './add-ride/add-ride.component';
import { RideListComponent } from './ride-list/ride-list.component';

const routes: Routes = [
  { path: 'add-ride', component: AddRideComponent },
  { path: 'ride-list', component: RideListComponent },
  { path: '', redirectTo: '/add-ride', pathMatch: 'full' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
