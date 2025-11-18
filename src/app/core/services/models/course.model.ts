export interface Course {
    id: number;
    title: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    category: string;
    duration: number; // duration in hours
    thumbnail: string;
    videoUrl: string;
    description: string;
}