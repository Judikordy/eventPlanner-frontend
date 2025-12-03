import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EventService, Event } from '../../services/event.service';
import { Auth } from '../../services/auth'; 
import { NgFor } from '@angular/common';
import { EventCard } from '../event-card/event-card';

@Component({
  selector: 'app-organized-events',
  standalone: true,
  imports: [CommonModule, RouterModule, EventCard],
  templateUrl: './organized-events.html',
})
export class OrganizedEvents implements OnInit {
  loading = true;
  events: Event[] = [];
  error?: string;

  constructor(private eventService: EventService, private auth: Auth) {}

  ngOnInit() {
  const userId = this.auth.getUserId();
  if (!userId) {
    this.error = 'User not found. Please login.';
    this.loading = false;
    return;
  }

  this.eventService.getOrganizedEvents().subscribe({
    next: (events) => {
      this.events = events.filter(ev => ev.organizerId === userId);
      this.loading = false;
    },
    error: (err) => {
      console.error(err);
      this.error = 'Failed to load organized events';
      this.loading = false;
    }
  });
}

}
