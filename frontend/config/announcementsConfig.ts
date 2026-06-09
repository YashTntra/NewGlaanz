export interface ManualAnnouncement {
  id: string;
  type: 'manual' | 'brand';
  message: string;
  destinationUrl?: string; // Optional URL or keyword
  imageUrl?: string;
  priority: number; // 1 (Highest) to 4 (Lowest)
  expiresAt?: string; // ISO format
}

export const ANNOUNCEMENT_CONFIG = {
  enabled: true,
  rotationSpeedMs: 8000,
  
  // Custom manual announcements
  manualAnnouncements: [
    {
      id: 'brand-1',
      type: 'brand',
      message: '✨ LUXURY PACKAGING & INSURED SECURE DELIVERY INCLUDED ✨',
      priority: 4,
    },
    {
      id: 'brand-2',
      type: 'brand',
      message: '💎 CERTIFIED HALLMARKED FINE JEWELLERY 💎',
      priority: 4,
    }
  ] as ManualAnnouncement[],

  // Global thresholds
  newArrivalDaysThreshold: 30,
  justLaunchedDaysThreshold: 7,
};
