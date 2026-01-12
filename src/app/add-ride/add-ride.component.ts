import { Component } from '@angular/core';
import { AppService } from '../app.service';

@Component({
  selector: 'app-add-ride',
  templateUrl: './add-ride.component.html',
  styleUrls: ['./add-ride.component.css']
})
export class AddRideComponent {
ride = {
    employeeId: '',
    vehicleType: 'Car',
    vehicleNo: '',
    vacantSeats: 1,
    time: '',
    pickup: '',
    destination: ''
  };

  constructor(private rideService: AppService) {}

 addRide() {
    if (!this.ride.employeeId || !this.ride.vehicleNo || !this.ride.time) {
      return;
    }

    this.rideService.addRide(this.ride);

    this.ride = {
      employeeId: '',
      vehicleType: 'Car',
      vehicleNo: '',
      vacantSeats: 1,
      time: '',
      pickup: '',
      destination: ''
    };
  }
}
