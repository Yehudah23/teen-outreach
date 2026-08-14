import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule, CommonModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css'],
})
export class Register {
  registered = false;

  registerData = {
    fullname: '',
    firstName: '',
    lastName: '',
    dob: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    school: '',
    classGrade: '',
    parentName: '',
    parentPhone: '',
    emergencyContact: '',
    interests: '',
    password: '',
    role: '',
  };

  onRegister(): void {
    this.registered = true;
    console.log(this.registerData);
  }
}
