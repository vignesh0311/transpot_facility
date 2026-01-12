import { Component } from '@angular/core';
import { AppService } from '../app.service';

@Component({
  selector: 'app-ride-list',
  templateUrl: './ride-list.component.html',
  styleUrls: ['./ride-list.component.css']
})
export class RideListComponent {
 employeeId = '';
  filterTime = '';
  vehicleType = '';
  rides: any[] = [];

  constructor(private rideService: AppService) {}

  searchRides() {
    if (!this.filterTime) {
      return;
    }
    this.rides = this.rideService.filterRides(this.filterTime, this.vehicleType);
  }

  bookRide(rideId: number) {
    if (!this.employeeId) {
      return;
    }

    const result = this.rideService.bookRide(rideId, this.employeeId);
  }

}
