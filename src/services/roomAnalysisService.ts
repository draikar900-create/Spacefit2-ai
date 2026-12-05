import { RoomScanResult } from '../types';
import { INITIAL_ROOM_SCAN } from '../data/mockData';

const ROOM_SCAN_KEY = 'spacefit_last_room_scan_v2';

export const roomAnalysisService = {
  getLastScan(): RoomScanResult {
    try {
      const data = localStorage.getItem(ROOM_SCAN_KEY);
      if (!data) return INITIAL_ROOM_SCAN;
      return JSON.parse(data);
    } catch {
      return INITIAL_ROOM_SCAN;
    }
  },

  saveScan(scan: RoomScanResult): void {
    localStorage.setItem(ROOM_SCAN_KEY, JSON.stringify(scan));
  },

  async analyzeVideoUpload(_file: File | null, customEquipment?: string[]): Promise<RoomScanResult> {
    // Simulate AI scanning delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    const detected = customEquipment && customEquipment.length > 0 
      ? customEquipment 
      : ['Dumbbells', 'Yoga Mat', 'Resistance Bands', 'Chair / Bench', 'Open Floor Space', 'Wall Space'];

    const result: RoomScanResult = {
      id: `scan-${Date.now()}`,
      userId: 'usr-demo-1',
      videoFileName: _file ? _file.name : 'room_workout_space.mp4',
      detectedEquipment: detected,
      estimatedSpaceSqFt: Math.floor(Math.random() * 100) + 100, // 100 to 200 sq ft
      roomType: 'Home Living / Bedroom Studio',
      scanStatus: 'completed',
      createdAt: new Date().toISOString()
    };

    this.saveScan(result);
    return result;
  }
};
