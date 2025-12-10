export interface UserData {
    name: string;
    phone: string;
    address: string;
    bloodType?: string;
}

export interface LocationData {
    lat: number;
    lng: number;
    accuracy: number;
}

export enum Tab {
    HOME = 'HOME',
    EARTHQUAKES = 'EARTHQUAKES',
    VIDEOS = 'VIDEOS',
    TRAINING = 'TRAINING',
    CHAT = 'CHAT',
    SETTINGS = 'SETTINGS'
}

export interface VideoContent {
    id: string;
    title: string;
    description: string;
    duration: string;
    url: string;
    category: 'before' | 'during' | 'after';
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    timestamp: number;
}

export interface Earthquake {
    earthquake_id: string;
    mag: number;
    location: string;
    date: string;
    time: string;
    depth: number;
    latitude: number;
    longitude: number;
}