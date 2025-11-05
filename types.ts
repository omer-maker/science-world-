import React from 'react';

// The presence of 'import React' in this file is crucial for TypeScript's JSX type resolution across the project.

export type Page = 'home' | 'learn' | 'games' | 'videos' | 'gallery' | 'progress';

export interface ChatMessage {
  sender: 'user' | 'mary';
  text: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
}

export interface Lesson {
  id: string;
  title: string;
  // FIX: Changed type to `React.ReactElement` to resolve "Cannot find namespace 'JSX'" error.
  // Using `JSX.Element` requires proper TypeScript configuration for the global JSX namespace,
  // while `React.ReactElement` works with a direct import of React.
  icon: React.ReactElement;
  content: string;
  videoUrl?: string;
  quiz: QuizQuestion[];
}

export interface YouTubeChannel {
    name: string;
    thumbnailUrl: string;
    description: string;
    link: string;
}

export interface Badge {
    id: string;
    name: string;
    icon: string;
    description: string;
}

export interface UserProgress {
    points: number;
    completedLessons: string[];
    badges: Badge[];
    quizScores: { [lessonId: string]: number };
}