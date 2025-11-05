

import React from 'react';
import type { Lesson, YouTubeChannel } from './types.ts';

// Science Icons
const PlantIcon = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className="h-12 w-12"
      viewBox="0 0 64 64" 
    >
        {/* Sun */}
        <circle cx="16" cy="16" r="8" fill="#FDB813"/>
        <line x1="16" y1="4" x2="16" y2="8" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="16" y1="24" x2="16" y2="28" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="4" y1="16" x2="8" y2="16" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="24" y1="16" x2="28" y2="16" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="7.5" y1="7.5" x2="10.3" y2="10.3" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="21.7" y1="21.7" x2="24.5" y2="24.5" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="7.5" y1="24.5" x2="10.3" y2="21.7" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="21.7" y1="10.3" x2="24.5" y2="7.5" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round"/>

        {/* Water Drops */}
        <path fill="#4FC3F7" d="M48,12 c-3.3,0-6,2.7-6,6 c0,3.3,6,10,6,10 s6-6.7,6-10 C54,14.7,51.3,12,48,12z"/>
        <path fill="#4FC3F7" d="M56,22 c-3.3,0-6,2.7-6,6 c0,3.3,6,10,6,10 s6-6.7,6-10 C62,24.7,59.3,22,56,22z"/>
        
        {/* Air Flow */}
        <path d="M8,38 c6-4,12,4,18,0" stroke="#B0BEC5" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="5, 5"/>
        <path d="M40,42 c6-4,12,4,18,0" stroke="#B0BEC5" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="5, 5"/>
        
        {/* Soil */}
        <path d="M0,54 H64 v10 H0 Z" fill="#8D6E63"/>
        
        {/* Plant */}
        <path d="M32,54 V30" stroke="#66BB6A" strokeWidth="3" strokeLinecap="round"/>
        <path d="M32,42 c-8-4-8-12,0-12" fill="#81C784"/>
        <path d="M32,42 c8-4,8-12,0-12" fill="#A5D6A7"/>
    </svg>
);

const StructureIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 64 64">
        {/* Soil Line */}
        <line x1="0" y1="52" x2="64" y2="52" stroke="#A0522D" strokeWidth="2" />
        
        {/* Roots */}
        <path d="M32,52 v8 M32,56 l-4,4 M32,56 l4,4 M32,58 l-6,-3 M32,58 l6,-3" stroke="#D2691E" strokeWidth="2" fill="none" strokeLinecap="round" />
        
        {/* Stem */}
        <path d="M32,52 V20" stroke="#228B22" strokeWidth="3" strokeLinecap="round" />
        
        {/* Leaf */}
        <path d="M32,40 C 42,42 45,32 32,34" fill="#32CD32" />
        <path d="M32,40 C 22,42 19,32 32,34" fill="#3CB371" />
        
        {/* Flower */}
        <circle cx="32" cy="16" r="6" fill="#FF69B4" />
        <circle cx="32" cy="16" r="3" fill="#FFD700" />
    </svg>
);

const BodyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24">
        {/* Head outline */}
        <path stroke="#607D8B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M12.083 21.5C6.513 21.5 2 17.57 2 12.646 2 7.723 6.088 3.5 12 3.5c.39 0 .78.016 1.166.048" />
        <path stroke="#607D8B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M15.166 21.5v-3.854a2.5 2.5 0 00-2.5-2.5h-1.332" />
        <path stroke="#607D8B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.5c0-1.04-.39-2.03-.974-2.834" />
        
        {/* Plant */}
        <path stroke="#4CAF50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M8.5 17.5v-5a1.5 1.5 0 011.5-1.5h0a1.5 1.5 0 011.5 1.5v1" />
        <path stroke="#4CAF50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M10 11.5c-1 0-1.5-1.333-1.5-2s.5-2 1.5-2c1.333 0 2 1 2 2.5" />
        <path stroke="#4CAF50" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" d="M11.5 12.5c1 0 1.5 1.333 1.5 2s-.5 2-1.5 2c-1.333 0-2-1-2-2.5" />

        {/* Water drops */}
        <path stroke="#2196F3" fill="#2196F3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" d="M7 8.5a1 1 0 002 0c0-1.667-2-1.667-2 0z" />
        <path stroke="#2196F3" fill="#2196F3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" d="M9.5 6.5a.5.5 0 101 0 .5.5 0 00-1 0z" />
        <path stroke="#2196F3" fill="#2196F3" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" d="M6 5.5a.5.5 0 101 0 .5.5 0 00-1 0z" />

        {/* Sun */}
        <g stroke="#FFC107" fill="#FFC107" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 8a2 2 0 11-4 0 2 2 0 014 0z" />
            <path d="M14 4v.5m0 7v.5m2.5-4h.5m-5.5 0h.5m1.768-1.768l.353.354m-4.242 3.535l.353.354m3.536 0l-.354.353m-3.535-4.242l-.354.354" />
        </g>
    </svg>
);


const SeedIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" viewBox="0 0 64 64">
        {/* Wind currents */}
        <path d="M4,24 C 20,12 40,36 60,24" stroke="#87CEEB" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="6, 6"/>
        <path d="M10,48 C 26,36 46,60 62,48" stroke="#ADD8E6" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeDasharray="6, 6"/>
        
        {/* Dandelion Seed */}
        <g transform="translate(20, 20) rotate(-30)">
            {/* Seed part */}
            <path d="M0,16 L0,24" stroke="#A0522D" strokeWidth="2"/>
            {/* Pappus (fluff) */}
            <line x1="0" y1="16" x2="-8" y2="8" stroke="#F5F5F5" strokeWidth="1.5" />
            <line x1="0" y1="16" x2="8" y2="8" stroke="#F5F5F5" strokeWidth="1.5" />
            <line x1="0" y1="16" x2="0" y2="6" stroke="#F5F5F5" strokeWidth="1.5" />
            <line x1="0" y1="16" x2="-6" y2="16" stroke="#F5F5F5" strokeWidth="1.5" />
            <line x1="0" y1="16" x2="6" y2="16" stroke="#F5F5F5" strokeWidth="1.5" />
             <line x1="0" y1="16" x2="-4" y2="12" stroke="#F5F5F5" strokeWidth="1.5" />
             <line x1="0" y1="16" x2="4" y2="12" stroke="#F5F5F5" strokeWidth="1.5" />
        </g>
    </svg>
);


export const LESSONS: Lesson[] = [
  {
    id: 'plant-needs',
    title: 'Plant Needs',
    icon: <PlantIcon />,
    content: "A plant is a living organism, just like a human. To live and grow, plants have basic needs: water, sunlight, space, and soil. They use these to carry out vital processes, like photosynthesis, which is how they make their own food.",
    videoUrl: "https://www.youtube.com/embed/TuLhW8SYZ4c",
    quiz: [
      {
        question: "Which of the following is NOT a basic need for a plant to make its own food?",
        options: ["Water", "Air", "Sunlight", "Rocks"],
        correctAnswer: "Rocks",
      },
      {
        question: "Plants make their food by a process known as...",
        options: ["Respiration", "Absorption", "Photosynthesis", "Digestion"],
        correctAnswer: "Photosynthesis",
      },
       {
        question: "Which part of the plant gets water and nutrients from the soil?",
        options: ["Roots", "Stems", "Leaves", "Flowers"],
        correctAnswer: "Roots",
      },
      {
        question: "What gas do plants take in from the air for photosynthesis?",
        options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
        correctAnswer: "Carbon Dioxide",
      },
      {
        question: "What do plants produce during photosynthesis that humans and animals breathe?",
        options: ["Carbon Dioxide", "Water", "Oxygen", "Sugar"],
        correctAnswer: "Oxygen",
      },
      {
        question: "Why do plants need space to grow?",
        options: ["To be lonely", "To get enough sunlight and nutrients", "To hide from animals", "To stay warm"],
        correctAnswer: "To get enough sunlight and nutrients",
      },
      {
        question: "What is the main source of energy for photosynthesis?",
        options: ["The moon", "The soil", "The sun", "The water"],
        correctAnswer: "The sun",
      },
      {
        question: "If a plant is kept in a dark room, what will happen?",
        options: ["It will grow faster", "It will produce flowers", "It will not be able to make food and will die", "It will turn blue"],
        correctAnswer: "It will not be able to make food and will die",
      },
      {
        question: "Besides water, what else do roots absorb from the soil?",
        options: ["Sunlight", "Air", "Nutrients", "Seeds"],
        correctAnswer: "Nutrients",
      },
      {
        question: "Which part of the plant is primarily responsible for photosynthesis?",
        options: ["Roots", "Stem", "Leaves", "Flower"],
        correctAnswer: "Leaves",
      },
    ],
  },
  {
    id: 'plant-parts',
    title: 'Parts of a Plant',
    icon: <StructureIcon />,
    content: "Each part of a plant has a special job. The roots anchor the plant and absorb water. The stem supports the plant and transports water through tubes called xylem. The leaves contain chlorophyll, which gives them their green color and absorbs sunlight to make food.",
    quiz: [
      {
        question: "Which part of the plant anchors it in the soil?",
        options: ["Leaves", "Stems", "Roots", "Flowers"],
        correctAnswer: "Roots",
      },
      {
        question: "The green color of a plant's leaves is due to the presence of...",
        options: ["Xylem", "Phloem", "Chlorophyll", "Stomata"],
        correctAnswer: "Chlorophyll",
      },
      {
        question: "What are the tiny openings on leaves that allow air to pass through?",
        options: ["Xylem", "Stomata", "Roots", "Phloem"],
        correctAnswer: "Stomata",
      },
      {
        question: "What is the main job of the stem?",
        options: ["To make seeds", "To absorb sunlight", "To support the plant and move water", "To look pretty"],
        correctAnswer: "To support the plant and move water",
      },
      {
        question: "What substance travels through the xylem tubes?",
        options: ["Food (sugar)", "Water and minerals", "Air", "Chlorophyll"],
        correctAnswer: "Water and minerals",
      },
      {
        question: "Which part of the plant is usually responsible for reproduction?",
        options: ["Roots", "Leaves", "Stem", "Flower"],
        correctAnswer: "Flower",
      },
      {
        question: "After a flower is pollinated, what does it often produce?",
        options: ["More leaves", "A new stem", "Seeds and fruit", "More roots"],
        correctAnswer: "Seeds and fruit",
      },
      {
        question: "What is the job of the phloem in a plant?",
        options: ["To carry water up", "To carry food (sugar) from the leaves", "To absorb sunlight", "To hold the plant in place"],
        correctAnswer: "To carry food (sugar) from the leaves",
      },
      {
        question: "Where does a plant store extra food?",
        options: ["In the air", "Only in the flowers", "In the roots, stem, or leaves", "Only in the leaves"],
        correctAnswer: "In the roots, stem, or leaves",
      },
      {
        question: "The tiny hairs on roots help them to...",
        options: ["Look fuzzy", "Absorb more water and nutrients", "Fight off insects", "Make food"],
        correctAnswer: "Absorb more water and nutrients",
      },
    ],
  },
  {
    id: 'plant-human-systems',
    title: 'Plant & Human Systems',
    icon: <BodyIcon />,
    content: "Both plants and humans need energy and gases to survive. Humans get energy by eating food, which is processed by the digestive system. Plants make their own food (sugar). Both have transport systems. Humans have a circulatory system with a heart and blood vessels (arteries and veins) to move blood. Plants have a vascular system with xylem (for water) and phloem (for food).",
    videoUrl: "https://www.youtube.com/embed/p-z_g0gT_4A",
    quiz: [
      {
        question: "The human system that moves blood through the body is called the...",
        options: ["Digestive system", "Respiratory system", "Circulatory system", "Nervous system"],
        correctAnswer: "Circulatory system",
      },
      {
        question: "Which vessels carry blood rich in oxygen from the heart to the body?",
        options: ["Arteries", "Veins", "Xylem", "Phloem"],
        correctAnswer: "Arteries",
      },
      {
        question: "What is the system in plants that moves water and food?",
        options: ["Digestive", "Circulatory", "Vascular", "Nervous"],
        correctAnswer: "Vascular",
      },
      {
        question: "What is the main organ of the human circulatory system?",
        options: ["Lungs", "Stomach", "Brain", "Heart"],
        correctAnswer: "Heart",
      },
      {
        question: "What do veins do?",
        options: ["Carry blood away from the heart", "Carry blood to the heart", "Carry water in plants", "Carry sugar in plants"],
        correctAnswer: "Carry blood to the heart",
      },
      {
        question: "How do humans primarily get their energy?",
        options: ["From the sun directly", "By eating food", "By drinking water", "By breathing air"],
        correctAnswer: "By eating food",
      },
      {
        question: "A plant's vascular system is made of...",
        options: ["Arteries and veins", "Heart and lungs", "Xylem and phloem", "Roots and leaves"],
        correctAnswer: "Xylem and phloem",
      },
      {
        question: "What gas do humans need to breathe in to live?",
        options: ["Carbon Dioxide", "Oxygen", "Nitrogen", "Helium"],
        correctAnswer: "Oxygen",
      },
      {
        question: "What gas do humans breathe out, which plants then use?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Water Vapor"],
        correctAnswer: "Carbon Dioxide",
      },
      {
        question: "A plant's xylem is most like which part of the human circulatory system?",
        options: ["The heart", "The arteries", "The veins", "The blood"],
        correctAnswer: "The arteries",
      },
    ],
  },
  {
    id: 'seed-dispersal',
    title: 'How Seeds Travel',
    icon: <SeedIcon />,
    content: "Seed dispersal is the movement of seeds away from the parent plant. This is important for plants to grow in new places. Seeds can travel in many ways: floating on water (like coconuts), traveling by wind (like dandelions), or sticking to animal fur (like burr seeds).",
    videoUrl: "https://www.youtube.com/embed/xY4JFOSuqvY",
    quiz: [
      {
        question: "The movement of seeds from one place to another is called:",
        options: ["Germination", "Seed dispersal", "Reproduction", "Growth"],
        correctAnswer: "Seed dispersal",
      },
      {
        question: "Maple and Dandelion seeds travel by wind because they are...",
        options: ["Light", "Spiny", "Heavy", "Smooth"],
        correctAnswer: "Light",
      },
      {
        question: "Burr seeds have spines so they can...",
        options: ["Float on water", "Travel by wind", "Stick to animal fur", "Be eaten by animals"],
        correctAnswer: "Stick to animal fur",
      },
      {
        question: "How does a coconut seed usually travel long distances?",
        options: ["By wind", "By sticking to fur", "By floating on water", "By exploding"],
        correctAnswer: "By floating on water",
      },
      {
        question: "Why is it important for seeds to travel away from the parent plant?",
        options: ["So they can be lonely", "To avoid competing for sunlight and water", "Because they like to travel", "To stay warmer"],
        correctAnswer: "To avoid competing for sunlight and water",
      },
      {
        question: "Some plants have pods that burst open to fling seeds away. This is called...",
        options: ["Wind dispersal", "Animal dispersal", "Explosive dispersal", "Water dispersal"],
        correctAnswer: "Explosive dispersal",
      },
      {
        question: "When an animal eats a fruit and drops the seeds elsewhere, this is a form of...",
        options: ["Wind dispersal", "Water dispersal", "Animal dispersal", "Fire dispersal"],
        correctAnswer: "Animal dispersal",
      },
      {
        question: "Which of these is NOT a method of seed dispersal?",
        options: ["Wind", "Water", "Animals", "Photosynthesis"],
        correctAnswer: "Photosynthesis",
      },
      {
        question: "A seed that is light and has fluffy, parachute-like parts is most likely dispersed by...",
        options: ["Water", "Wind", "Animals", "Explosion"],
        correctAnswer: "Wind",
      },
      {
        question: "What is the process called when a seed starts to sprout and grow into a plant?",
        options: ["Dispersal", "Photosynthesis", "Germination", "Pollination"],
        correctAnswer: "Germination",
      },
    ],
  },
];

export const YOUTUBE_CHANNELS: YouTubeChannel[] = [
    {
        name: "Kheta Junior",
        thumbnailUrl: "https://storage.googleapis.com/aai-web-samples/user-assets/kheta-junior-thumbnail-2.png",
        description: "Educational and fun videos covering various subjects for young students.",
        link: "https://www.youtube.com/@kheta-junior55",
    },
    {
        name: "National Geographic Kids",
        thumbnailUrl: "https://picsum.photos/seed/natgeo/300/200",
        description: "Nat Geo Kids makes it fun to explore your world with weird, wild, and wacky videos!",
        link: "https://www.youtube.com/channel/UCXVCgDuD_QCkI7gTKU7-tpg",
    },
    {
        name: "Science Max",
        thumbnailUrl: "https://picsum.photos/seed/sciencemax/300/200",
        description: "Science Max is a science show that turbocharges all the science experiments you've done at home.",
        link: "https://www.youtube.com/@ScienceMax",
    },
    {
        name: "FreeSchool",
        thumbnailUrl: "https://picsum.photos/seed/freeschool/300/200",
        description: "FreeSchool is a safe and friendly place to expose children to famous art, classical music, and literature.",
        link: "https://www.youtube.com/@FreeSchool",
    },
    {
        name: "Peekaboo Kidz",
        thumbnailUrl: "https://picsum.photos/seed/peekaboo/300/200",
        description: "Peekaboo Kidz is a channel full of animated videos that will help you learn about the world around you.",
        link: "https://www.youtube.com/@PeekabooKidz",
    }
];