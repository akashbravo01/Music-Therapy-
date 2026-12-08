import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-appointment',
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.css']
})
export class AppointmentComponent implements OnInit {
  therapist!: any;
  email!: string;
  name!: string;
  therapistName!: string;

  popupVisible = false;
  popupMessage = '';
  selectedTherapist: any = null;
  appointmentDateString: string = '';

  feedbackPopupVisible = false;
  feedbackPopupMessage = '';

  therapists = [
    { specialization: 'Depression' },
    { specialization: 'Depression' },
    { specialization: 'Depression' },
    { specialization: 'Anxiety' },
    { specialization: 'Anxiety' },
    { specialization: 'Anxiety' }
  ];

  therapistDetails: any[] = [];

  constructor(private http: HttpClient, private toastr: ToastrService) { }

  ngOnInit(): void {
    this.getTherapistDetails();
    this.getTherapistStatus();
  }

  getTherapistDetails(): void {
    this.http.get('http://localhost:5001/api/userDetails', { withCredentials: true })
      .subscribe({
        next: (response: any) => {
          console.log(response);
          this.email = response.email;
          this.name = response.name ? response.name : 'Name not available';
          console.log(`The email of the current logged in user is ${this.email}`);
          console.log(`The user name is ${this.name}`);
        },
        error: (err) => {
          console.log(err);
        }
      });
  }

  getTherapistStatus(): void {
    this.http.get<any[]>('http://localhost:5001/api/therapistStatus')
      .subscribe(
        (response: any[]) => {
          console.log(response);
          this.therapistDetails = response;
        },
        (err: any) => {
          console.log(err);
        }
      );
  }

  assignStatus(therapist: any): void {
    const currentDate = new Date();
    const currentHour = currentDate.getHours();
    let appointmentDate: any;

    if (!(currentHour >= 19 || currentHour < 12)) {
      this.toastr.error("Bookings can only be made between 7PM and 12PM (noon) the next day", "Error", {
        progressBar: true
      });
      return;
    }

    if (currentHour >= 19 && currentHour < 24) {
      appointmentDate = new Date(currentDate.getTime() + 24 * 60 * 60 * 1000);
      this.appointmentDateString = appointmentDate.toISOString().substring(0, 10);
    } else {
      appointmentDate = currentDate;
      this.appointmentDateString = appointmentDate.toISOString().substring(0, 10);
    }

    // DO NOT set therapist.status here!
    this.selectedTherapist = therapist;
    this.popupMessage = "Do you want to book this appointment?";
    this.popupVisible = true;
  }

  confirmAppointment(): void {
    const therapist = this.selectedTherapist;
    therapist.status = 'Assigned';
    this.http.put(`http://localhost:5001/api/therapistStatus/${therapist.therapistName}`, therapist)
      .subscribe(
        (response) => {
          this.therapistName = therapist.therapistName;

          this.http.post('http://localhost:5001/api/confirmAppointment', {
            email: this.email,
            name: this.therapistName,
            date: this.appointmentDateString
          }).subscribe(
            (response) => {
              this.popupVisible = false;
              this.feedbackPopupMessage = "Appointment Booked Successfully!";
              this.feedbackPopupVisible = true;
            }
          );

          setTimeout(() => {
            therapist.status = 'Available';
            this.http.put(`http://localhost:5001/api/therapistStatus/${therapist.therapistName}`, therapist)
              .subscribe();
          }, 20000);
        }
      );
  }

  cancelPopup(): void {
    this.popupVisible = false;
    this.selectedTherapist = null;
  }

  cancelAppointment(therapist: any): void {
    therapist.status = 'Available';
    this.http.put(`http://localhost:5001/api/therapistStatus/${therapist.therapistName}`, therapist)
      .subscribe(
        (response) => {
          this.getTherapistStatus();
          this.feedbackPopupMessage = "Appointment Cancelled!";
          this.feedbackPopupVisible = true;
        },
        (err) => {
          console.error(err);
        }
      );
  }
}
