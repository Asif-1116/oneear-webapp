export type BridgeMode = 'media_only' | 'media_and_calls';
export type TransportPreference = 'wifi' | 'usb';
export type DeviceType = 'phone' | 'laptop';
export type DeviceStatus = 'connected' | 'disconnected' | 'pairing';
export type Plan = 'free' | 'pro' | 'team';
export type SubscriptionStatus = 'active' | 'trialing' | 'past_due' | 'canceled';

export interface Profile {
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  plan: Plan;
  created_at: string;
}

export interface Device {
  id: string;
  user_id: string;
  device_type: DeviceType;
  device_name: string;
  status: DeviceStatus;
  last_connected_at: string | null;
  created_at: string;
}

export interface ActivityLogEntry {
  id: string;
  user_id: string;
  event_type: string;
  description: string;
  created_at: string;
}

export interface UserSettings {
  user_id: string;
  bridge_mode: BridgeMode;
  transport_preference: TransportPreference;
  email_alerts: boolean;
  connection_alerts: boolean;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

export interface Subscription {
  user_id: string;
  plan: Plan;
  status: SubscriptionStatus;
  current_period_end: string | null;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: Partial<Profile> & { user_id: string };
        Update: Partial<Profile>;
      };
      devices: {
        Row: Device;
        Insert: Omit<Device, 'id' | 'created_at'> & { id?: string };
        Update: Partial<Device>;
      };
      activity_log: {
        Row: ActivityLogEntry;
        Insert: Omit<ActivityLogEntry, 'id' | 'created_at'> & { id?: string };
        Update: Partial<ActivityLogEntry>;
      };
      settings: {
        Row: UserSettings;
        Insert: Partial<UserSettings> & { user_id: string };
        Update: Partial<UserSettings>;
      };
      contact_submissions: {
        Row: ContactSubmission;
        Insert: Omit<ContactSubmission, 'id' | 'created_at'> & { id?: string };
        Update: Partial<ContactSubmission>;
      };
      subscriptions: {
        Row: Subscription;
        Insert: Partial<Subscription> & { user_id: string };
        Update: Partial<Subscription>;
      };
    };
  };
}
