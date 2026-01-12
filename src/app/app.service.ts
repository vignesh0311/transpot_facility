import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  private rides: any[] = [];
  private idCounter = 1;

  addRide(ride: any) {
    this.rides.push({
      ...ride,
      id: this.idCounter++,
      bookedEmployees: [],
    });
  }

  getAllRides(): any[] {
    return this.rides;
  }

  bookRide(rideId: number, employeeId: string): string {
    const ride = this.rides.find((r) => r.id === rideId);
    if (!ride) return 'Ride not found';

    if (ride.employeeId === employeeId) return 'Cannot book your own ride';

    if (ride.bookedEmployees.includes(employeeId))
      return 'You already booked this ride';

    if (ride.vacantSeats <= 0) return 'No seats available';

    ride.bookedEmployees.push(employeeId);
    ride.vacantSeats--;

    return 'SUCCESS';
  }

  filterRides(time: string, vehicleType: string): any[] {
    const selectedMinutes = this.toMinutes(time);

    return this.rides.filter((ride) => {
      const rideMinutes = this.toMinutes(ride.time);
      const timeMatch = Math.abs(rideMinutes - selectedMinutes) <= 60;
      const typeMatch = !vehicleType || ride.vehicleType === vehicleType;
      return timeMatch && typeMatch && ride.vacantSeats > 0;
    });
  }

  private toMinutes(time: string): number {
    const [h, m] = time.split(':').map(Number);
    return h * 60 + m;
  }
}
