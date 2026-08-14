import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Event{
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  description: string;
}


@Component({
  selector: 'app-eventdetails',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './eventdetails.html',
  styleUrl: './eventdetails.css',
})

export class Eventdetails {
   eventId: string | null = null;
   event: Event | null = null;
   isSubmitted: boolean = false;

   constructor(private route: ActivatedRoute) {}

   applicant = {
    fullName:'',
    email:'',
    age:'',
    phone:'',
    eventId:'',
    guardianName:'',
    notes:''
   }


   eventsDatabase: Record<string, Event> = {
    'bible-bootcamp': {
      id: 'bible-bootcamp',
      title: 'Teens Bible Winter Bootcamp',
      date: 'December 15 - 20, 2026',
      time: '9:00 AM - 3:00 PM Daily',
      venue: 'Main Outreach Center, Hall A',
      description: 'An intensive 6-day program focused on establishing teenagers in the fundamental truths of Scripture, personal Bible study methods, and spiritual discipline.'
    },
    'teens-picnic': {
      id: 'teens-picnic',
      title: 'Teens Outdoor Picnic',
      date: 'August 22, 2026',
      time: '11:00 AM - 4:00 PM',
      venue: 'Lakeside Community Park',
      description: 'A relaxed afternoon of team games, outdoor fellowship, food, and meaningful conversations in a safe, fun environment.'
    },
    'tech-bootcamp': {
      id: 'tech-bootcamp',
      title: 'Teens Tech Summer Bootcamp',
      date: 'August 10 - 21, 2026',
      time: '10:00 AM - 2:00 PM (Mon - Fri)',
      venue: 'Tech Innovation Hub, Room 3B',
      description: 'Hands-on practical training covering web development basics, digital problem solving, and modern technology fundamentals.'
    },
    'fasting-prayer': {
      id: 'fasting-prayer',
      title: 'Teens Fasting & Prayer Retreat',
      date: 'September 5, 2026',
      time: '8:00 AM - 2:00 PM',
      venue: 'Grace Chapel Sanctuary',
      description: 'A quiet day set aside for guided prayer, worship, reading Scripture, and learning spiritual discipline.'
    },
    'leadership-summit': {
      id: 'leadership-summit',
      title: 'Teens Leadership Summit',
      date: 'October 17, 2026',
      time: '9:00 AM - 4:00 PM',
      venue: 'Civic Auditorium',
      description: 'Workshops led by experienced mentors covering public speaking, community project planning, team building, and personal integrity.'
    },
    'sports-competition': {
      id: 'sports-competition',
      title: 'Teens Annual Sports Tournament',
      date: 'November 14, 2026',
      time: '8:30 AM - 5:00 PM',
      venue: 'Community Sports Complex',
      description: 'Track, football, basketball, and indoor games encouraging healthy competition, teamwork, and physical fitness.'
    }
  };

   ngOnInit(){
    this.eventId = this.route.snapshot.paramMap.get('id');

    if (this.eventId && this.eventsDatabase[this.eventId]) {
      this.event = this.eventsDatabase[this.eventId];
      this.applicant.eventId = this.event.id;
    } else {
      this.event = null;
      this.applicant.eventId = '';
    }
   }
   onsubmit(){
    this.isSubmitted = true; 



  
   }}

