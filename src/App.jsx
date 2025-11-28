import React, { useState } from 'react';

const events = [
  {
    id: 1,
    title: 'Hackathon 2025',
    date: '01 Dec 2025',
    location: 'CSE Lab',
    description:
      '24-hour coding event where teams build innovative projects. Includes mentoring sessions and prizes.',
  },
  {
    id: 2,
    title: 'Tech Talk: React Basics',
    date: '05 Dec 2025',
    location: 'Seminar Hall',
    description:
      'Introduction to React components, props, and state management for beginners.',
  },
  {
    id: 3,
    title: 'Cultural Night',
    date: '10 Dec 2025',
    location: 'Main Auditorium',
    description:
      'An evening of music, dance, and drama organised by various student clubs.',
  },
];

function Modal({ event, onClose }) {
  if (!event) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{event.title}</h2>
        <p><strong>Date:</strong> {event.date}</p>
        <p><strong>Location:</strong> {event.location}</p>
        <p className="modal-description">{event.description}</p>
        <button className="close-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

function EventCard({ event, onOpen }) {
  return (
    <div className="event-card">
      <h3>{event.title}</h3>
      <p>{event.date} &middot; {event.location}</p>
      <button onClick={() => onOpen(event)}>View Details</button>
    </div>
  );
}

export default function App() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleOpenModal = (event) => {
    setSelectedEvent(event);
  };

  const handleCloseModal = () => {
    setSelectedEvent(null);
  };

  return (
    <div className="app">
      <h1>Upcoming Events</h1>
      <div className="events-grid">
        {events.map((event) => (
          <EventCard key={event.id} event={event} onOpen={handleOpenModal} />
        ))}
      </div>

      <Modal event={selectedEvent} onClose={handleCloseModal} />
    </div>
  );
}
