import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { io, Socket } from 'socket.io-client';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'tanklevel';
  equipmentData: any[] = [];
  tankLevel = 0; // Default starting level
  tankId = 'FM002'; // Change if needed

  private socket!: Socket;

  // ngOnInit(): void {
  //   // Connect to your WebSocket server

    
  //   // this.socket = io('https://tanklevel-production.up.railway.app', {
  //     this.socket = io('http://localhost:4000', {
  //   // this.socket = io('https://tanklevel.onrender.com', {
  //     transports: ['websocket'], // Helps avoid polling fallback
  //   });

  //   this.socket.on('connect', () => {
  //     console.log('✅ Connected to WebSocket server');
  //   });

  //   this.socket.on('equipment-update', (data: any[]) => {
  //     console.log('📦 Live Data Received:', data);
  //     this.equipmentData = data;

  //     // 🔁 Get the most recent reading for the tankId
  //     const recent = [...data]
  //       .filter(d => d.tankid === this.tankId)
  //       .pop(); // Take the last matching record

  //     if (recent && recent.level) {
  //       const parsed = parseFloat(recent.level.replace('%', ''));
  //       this.tankLevel = isNaN(parsed) ? 0 : parsed;
  //     }
  //   });

  //   this.socket.on('disconnect', () => {
  //     // console.log('❌ Disconnected from WebSocket server');
  //   });
  // }

  ngOnInit(){
    // Connect to your WebSocket server

    
    // this.socket = io('https://tanklevel-production.up.railway.app', {
      // this.socket = io('http://localhost:4000', {
    this.socket = io('https://tanklevel.onrender.com', {
      transports: ['websocket'], // Helps avoid polling fallback
    });

    this.socket.on('connect', () => {
      // console.log('✅ Connected to WebSocket server');
    });

    this.socket.on('equipment-update', (data: any[]) => {
      // console.log('📦 Live Data Received:', data);
      this.equipmentData = data;

      // 🔁 Get the most recent reading for the tankId
const recent = [...(Array.isArray(data) ? data : [data])]
  .filter(d => d.tank_id === this.tankId)
  .pop();

if (recent && recent.level) {
  const parsed = parseFloat(recent.level.replace('%', ''));
  this.tankLevel = isNaN(parsed) ? 0 : parsed;
}

    });

    this.socket.on('disconnect', () => {
      // console.log('❌ Disconnected from WebSocket server');
    });
  }

  getWaterColor(): string {
    if (this.tankLevel > 100) return 'danger';     // Red
    if (this.tankLevel > 50) return 'warning';     // Orange
    return 'normal';                               // Blue/Green
  }
}
