import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-articles',
  imports: [FormsModule, CommonModule],
  templateUrl: './articles.html',
  styleUrls: ['./articles.css'],
})
export class Articles {
  articles = [
    {
      id: 1,
      title: 'Getting Started: Joining Royals&Nobles Teens',
      author: 'Admin',
      date: '2026-08-01',
      excerpt: 'A quick guide on how to join and what to expect from the program.',
      image: '/images/blog1.jpg'
    },
    {
      id: 2,
      title: 'Leadership Skills for Teens',
      author: 'Jane Doe',
      date: '2026-07-20',
      excerpt: 'Practical leadership tips and activities you can try this week.',
      image: '/images/blog2.jpg'
    },
    {
      id: 3,
      title: 'Balancing School and Mentorship',
      author: 'John Smith',
      date: '2026-07-05',
      excerpt: 'How to manage time between studies and being a mentor/mentee.',
      image: '/images/blog3.jpg'
    }
  ];
}
