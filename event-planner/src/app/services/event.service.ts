import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Attendee {
  id: string;
  name: string;
  status: AttendanceStatus;
}

export type AttendanceStatus = 'Going' | 'Maybe' | 'Not Going';

export interface Event {
  _id: string; 
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  organizerName: string;
  organizerId: string;
  role: 'organizer' | 'attendee';
  attendees?: Attendee[];
}

export interface CreateEventDto {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
}

@Injectable({
  providedIn: 'root'
})
export class EventService {

  private apiUrl = 'http://localhost:3000/api/events';

  constructor(private http: HttpClient) {}

  getEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(this.apiUrl);
  }

getEventById(id: string): Observable<Event> {
  return this.http.get<Event>(`${this.apiUrl}/${id}`);
}


  getOrganizedEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(`${this.apiUrl}/organized`);
  }

  getInvitedEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(`${this.apiUrl}/invited`);
  }

  createEvent(dto: CreateEventDto): Observable<Event> {
    return this.http.post<Event>(this.apiUrl, dto);
  }

  deleteEvent(eventId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${eventId}`);
  }

  updateAttendance(eventId: string, attendeeId: string, status: 'Going' | 'Maybe' | 'Not Going'): Observable<Attendee> {
    return this.http.put<Attendee>(
      `${this.apiUrl}/${eventId}/attendees/${attendeeId}`,
      { status }
    );
  }
}
