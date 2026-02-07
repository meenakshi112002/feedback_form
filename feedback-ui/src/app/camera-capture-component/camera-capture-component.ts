import { Component, EventEmitter, Output, OnInit, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as faceapi from 'face-api.js';

@Component({
  selector: 'app-camera-capture',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './camera-capture-component.html',
  styleUrls: ['./camera-capture-component.css']
})
export class CameraCaptureComponent implements OnInit, AfterViewInit {
  @Output() captured = new EventEmitter<string>();

  video!: HTMLVideoElement;
  faceDetected: boolean = false;
  modelLoaded: boolean = false;

  async ngOnInit() {
  try {
    await faceapi.nets.tinyFaceDetector.loadFromUri('/assets/models');
    this.modelLoaded = true;
    console.log('Face-api model loaded');

    // ✅ NOW start camera
    this.startCamera();

  } catch (err) {
    console.error('Error loading face-api model:', err);
  }
}


  ngAfterViewInit() {
  this.video = document.getElementById('video') as HTMLVideoElement;
}


  async startCamera() {
    if (!this.modelLoaded) {
      console.error('Model not loaded yet!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      this.video.srcObject = stream;
      await this.video.play();
      this.detectFace(); // Start detection after video plays
    } catch (err) {
      console.error('Error accessing camera:', err);
    }
  }

  async detectFace() {
    const options = new faceapi.TinyFaceDetectorOptions();

    const interval = setInterval(async () => {
      const detections = await faceapi.detectAllFaces(this.video, options);
      if (detections.length > 0) {
        this.faceDetected = true;
        clearInterval(interval);
        this.autoCapture();
      }
    }, 100);
  }

  autoCapture() {
    if (!this.faceDetected) return;

    const canvas = document.createElement('canvas');
    canvas.width = this.video.videoWidth;
    canvas.height = this.video.videoHeight;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(this.video, 0, 0, canvas.width, canvas.height);

    const imageBase64 = canvas.toDataURL('image/png');
    this.captured.emit(imageBase64);

    // Stop all tracks after capture
    const stream = this.video.srcObject as MediaStream;
    stream.getTracks().forEach(track => track.stop());
  }
}
