// src/components/LabDashboard.jsx
import React, { useState } from 'react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from './ui/dropdown-menu';

// Import icons from react-icons
import { FaReact, FaPython, FaHtml5, FaNodeJs, FaAngular, FaVuejs, FaSass,  FaDocker, FaAws } from 'react-icons/fa';
import { DiDotnet, DiJava, DiMongodb, DiGit, DiRust, DiGo, DiPostgresql, DiHeroku } from 'react-icons/di';
import { SiGraphql, SiTensorflow, SiTailwindcss, SiTypescript, SiVite, SiNextdotjs,  SiKubernetes, SiJquery, SiRedux } from 'react-icons/si';

import Pacman from '../Pacman.webp'

interface TechLab {
  id: string;
  name: string;
  icon: JSX.Element;
  position: { row: number; col: number };
  url: string;
}

// Map of technology IDs to their official URLs
const techUrls: Record<string, string> = {
  'react': 'https://react.dev/',
  'csharp': 'https://dotnet.microsoft.com/languages/csharp',
  'angular': 'https://angular.io/',
  'tailwind': 'https://tailwindcss.com/',
  'graphql': 'https://graphql.org/',
  'node': 'https://nodejs.org/',
  'tensorflow': 'https://www.tensorflow.org/',
  'html5': 'https://developer.mozilla.org/en-US/docs/Glossary/HTML5',
  'python': 'https://www.python.org/',
  'java': 'https://www.java.com/en/',
  'typescript': 'https://www.typescriptlang.org/',
  'vuejs': 'https://vuejs.org/',
  'vite': 'https://vitejs.dev/',
  'nextjs': 'https://nextjs.org/',
  'sass': 'https://sass-lang.com/',
  'wordpress': 'https://wordpress.org/',
  'docker': 'https://www.docker.com/',
  'aws': 'https://aws.amazon.com/',
  'mongodb': 'https://www.mongodb.com/',
  'git': 'https://git-scm.com/',
  'rust': 'https://www.rust-lang.org/',
  'go': 'https://go.dev/',
  'postgres': 'https://www.postgresql.org/',
  'heroku': 'https://www.heroku.com/',
  'socketio': 'https://socket.io/',
  'kubernetes': 'https://kubernetes.io/',
  'jquery': 'https://jquery.com/',
  'redux': 'https://redux.js.org/'
};

const techLabs: TechLab[] = [
  { id: 'react', name: 'React', icon: <FaReact className="w-12 h-12 text-blue-400" />, position: { row: 0, col: 0 }, url: techUrls.react },
  { id: 'csharp', name: 'C#', icon: <DiDotnet className="w-12 h-12 text-purple-600" />, position: { row: 0, col: 1 }, url: techUrls.csharp },
  { id: 'typescript', name: 'TypeScript', icon: <SiTypescript className="w-12 h-12 text-blue-500" />, position: { row: 0, col: 2 }, url: techUrls.typescript },
  { id: 'angular', name: 'Angular', icon: <FaAngular className="w-12 h-12 text-red-600" />, position: { row: 0, col: 3 }, url: techUrls.angular },
  { id: 'tailwind', name: 'Tailwind CSS', icon: <SiTailwindcss className="w-12 h-12 text-cyan-400" />, position: { row: 0, col: 4 }, url: techUrls.tailwind },

  { id: 'html5', name: 'HTML5', icon: <FaHtml5 className="w-12 h-12 text-orange-600" />, position: { row: 1, col: 0 }, url: techUrls.html5 },
  { id: 'graphql', name: 'GraphQL', icon: <SiGraphql className="w-12 h-12 text-pink-500" />, position: { row: 1, col: 1 }, url: techUrls.graphql },
  { id: 'vite', name: 'Vite', icon: <SiVite className="w-12 h-12 text-purple-400" />, position: { row: 1, col: 2 }, url: techUrls.vite },
  { id: 'node', name: 'Node.js', icon: <FaNodeJs className="w-12 h-12 text-green-500" />, position: { row: 1, col: 3 }, url: techUrls.node },
  { id: 'nextjs', name: 'Next.js', icon: <SiNextdotjs className="w-12 h-12 text-white" />, position: { row: 1, col: 4 }, url: techUrls.nextjs },

  { id: 'tensorflow', name: 'TensorFlow', icon: <SiTensorflow className="w-12 h-12 text-orange-500" />, position: { row: 2, col: 0 }, url: techUrls.tensorflow },
  { id: 'git', name: 'Git', icon: <DiGit className="w-12 h-12 text-red-700" />, position: { row: 2, col: 1 }, url: techUrls.git },
  { id: 'mongodb', name: 'MongoDB', icon: <DiMongodb className="w-12 h-12 text-green-500" />, position: { row: 2, col: 2 }, url: techUrls.mongodb },
  { id: 'python', name: 'Python', icon: <FaPython className="w-12 h-12 text-yellow-400" />, position: { row: 2, col: 3 }, url: techUrls.python },
  { id: 'java', name: 'Java', icon: <DiJava className="w-12 h-12 text-red-500" />, position: { row: 2, col: 4 }, url: techUrls.java },

  { id: 'docker', name: 'Docker', icon: <FaDocker className="w-12 h-12 text-blue-500" />, position: { row: 3, col: 0 }, url: techUrls.docker },
  { id: 'aws', name: 'AWS', icon: <FaAws className="w-12 h-12 text-orange-400" />, position: { row: 3, col: 1 }, url: techUrls.aws },
  { id: 'kubernetes', name: 'Kubernetes', icon: <SiKubernetes className="w-12 h-12 text-blue-500" />, position: { row: 3, col: 2 }, url: techUrls.kubernetes },
  { id: 'heroku', name: 'Heroku', icon: <DiHeroku className="w-12 h-12 text-purple-500" />, position: { row: 3, col: 3 }, url: techUrls.heroku },
  { id: 'go', name: 'Go', icon: <DiGo className="w-12 h-12 text-cyan-500" />, position: { row: 3, col: 4 }, url: techUrls.go },

  { id: 'redux', name: 'Redux', icon: <SiRedux className="w-12 h-12 text-purple-400" />, position: { row: 4, col: 0 }, url: techUrls.redux },
  { id: 'vuejs', name: 'Vue.js', icon: <FaVuejs className="w-12 h-12 text-green-500" />, position: { row: 4, col: 1 }, url: techUrls.vuejs },
  { id: 'postgresql', name: 'Postgres', icon: <DiPostgresql className="w-12 h-12 text-blue-500" />, position: { row: 4, col: 2 }, url: techUrls.postgres },
  { id: 'jquery', name: 'jQuery', icon: <SiJquery className="w-12 h-12 text-blue-500" />, position: { row: 4, col: 3 }, url: techUrls.jquery },
  { id: 'sass', name: 'Sass', icon: <FaSass className="w-12 h-12 text-pink-500" />, position: { row: 4, col: 4 }, url: techUrls.sass },
];

const GRID_ROWS = 5;
const GRID_COLS = 5;

export const LabDashboard = ({ remainingTime, onExit }: { remainingTime: number; onExit: () => void }) => {
  const [playerPosition, setPlayerPosition] = useState({ row: 0, col: 0 });
  const [selectedCategory, setSelectedCategory] = useState('Programming');

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentLab = techLabs.find(
    (l) => l.position.row === playerPosition.row && l.position.col === playerPosition.col
  );
  
  const handleAction = () => {
    if (currentLab) {
      window.open(currentLab.url, '_blank');
    }
  };

  const movePlayer = (dx: number, dy: number) => {
    if (dx === 0 && dy === 0) {
      handleAction();
      return;
    }
    
    setPlayerPosition((prev) => {
      const newRow = Math.max(0, Math.min(GRID_ROWS - 1, prev.row + dy));
      const newCol = Math.max(0, Math.min(GRID_COLS - 1, prev.col + dx));
      return { row: newRow, col: newCol };
    });
  };

  const renderGridCells = () => {
    const cells = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const isPlayerHere = playerPosition.row === r && playerPosition.col === c;
        const lab = techLabs.find(
          (l) => l.position.row === r && l.position.col === c
        );

        cells.push(
          <div
            key={`${r}-${c}`}
            className={`
              relative w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32
              border-2 border-grid-cyan flex items-center justify-center
              ${lab ? 'bg-tech-box-bg' : 'bg-background-dark/50'}
              ${isPlayerHere ? 'z-10' : ''}
            `}
          >
            {lab && (
              <div className="flex flex-col items-center justify-center p-2 text-center">
                {lab.icon}
                <span className="text-xs font-semibold text-text-light">{lab.name}</span>
              </div>
            )}
            {isPlayerHere && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="text-pacman-yellow text-4xl animate-pulse">
                  <img src={Pacman} alt="Pac-Man" className="w-10 h-10" />
                </span>
              </div>
            )}
            {!lab && (
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-grid-cyan/20 to-transparent transform rotate-45"></div>
            )}
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className="flex flex-col lg:flex-row p-4 gap-8 max-w-7xl mx-auto">
      {/* Left Sidebar */}
      <div className="w-full lg:w-1/4 space-y-8 flex flex-col items-start p-4 bg-background-dark rounded-lg">
        <DropdownMenu>
          <DropdownMenuTrigger className="w-full bg-button-dark p-3 rounded-md text-left flex items-center justify-between text-text-light border border-grid-cyan hover:bg-button-dark/80 transition-colors">
            {selectedCategory}
            <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[var(--radix-dropdown-menu-trigger-width)] bg-button-dark border border-grid-cyan text-text-light">
            <DropdownMenuItem onClick={() => setSelectedCategory('Programming')} className="hover:bg-grid-cyan/20 cursor-pointer p-2">
              Programming
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setSelectedCategory('AI/ML')} className="hover:bg-grid-cyan/20 cursor-pointer p-2">
              AI/ML
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="mt-8 p-4 border-2 border-grid-cyan rounded-md flex flex-col items-center">
            <h3 className="text-xl font-bold mb-4 text-grid-cyan">Movement</h3>
            <div className="grid grid-cols-3 gap-2">
                <div className="col-span-1"></div>
                <button onClick={() => movePlayer(0, -1)} className="w-16 h-12 p-3 bg-button-dark text-text-light border border-grid-cyan hover:bg-grid-cyan/20 transition-colors rounded-md flex items-center justify-center">↑</button>
                <div className="col-span-1"></div>
                <button onClick={() => movePlayer(-1, 0)} className="w-16 h-12 p-3 bg-button-dark text-text-light border border-grid-cyan hover:bg-grid-cyan/20 transition-colors rounded-md flex items-center justify-center">←</button>
                <button onClick={() => movePlayer(0, 0)} className="w-16 h-12 p-3 bg-button-dark text-text-light border border-grid-cyan hover:bg-grid-cyan/20 transition-colors rounded-md flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 8h16M4 16h16"></path></svg>
                </button>
                <button onClick={() => movePlayer(1, 0)} className="w-16 h-12 p-3 bg-button-dark text-text-light border border-grid-cyan hover:bg-grid-cyan/20 transition-colors rounded-md flex items-center justify-center">→</button>
                <div className="col-span-1"></div>
                <button onClick={() => movePlayer(0, 1)} className="w-16 h-12 p-3 bg-button-dark text-text-light border border-grid-cyan hover:bg-grid-cyan/20 transition-colors rounded-md flex items-center justify-center">↓</button>
                <div className="col-span-1"></div>
            </div>
        </div>

        {/* Enter Lab Button - Separate Box */}
        <div className="p-4 border-2 border-grid-cyan rounded-md flex flex-col items-center">
             <h3 className="text-xl font-bold mb-4 text-grid-cyan">Lab Action</h3>
            <button 
                className="w-full bg-grid-cyan text-background-dark font-bold py-4 px-6 rounded-md uppercase tracking-widest text-lg shadow-lg hover:bg-grid-cyan/80 transition-colors" 
                onClick={handleAction}
            >
                {currentLab ? `Enter ${currentLab.name} Lab` : 'Move to a Lab'}
            </button>
        </div>
      </div>

      {/* Main Grid and Right Panel */}
      <div className="flex-1 flex flex-col lg:flex-row gap-8">
        {/* Main Grid */}
        <div
          className="grid auto-rows-fr gap-2 lg:gap-4 p-4 border-4 border-grid-cyan rounded-lg relative w-full lg:w-3/4"
          style={{
            gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
          }}
        >
          {renderGridCells()}
        </div>

        {/* Right Panel for Time and Exit */}
        <div className="w-full lg:w-1/4 p-4 space-y-6 flex flex-col justify-center bg-background-dark rounded-lg border border-grid-cyan">
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold text-grid-cyan">Time Remaining</h3>
            <div className={`text-5xl font-extrabold ${remainingTime <= 60 ? 'text-red-500 animate-pulse' : 'text-primary'}`}>
              {formatTime(remainingTime)}
            </div>
          </div>
          <button 
            className="w-full bg-grid-cyan text-background-dark font-bold py-4 px-6 rounded-md uppercase tracking-widest text-lg shadow-lg hover:bg-grid-cyan/80 transition-colors"
            onClick={onExit}
          >
            Exit Lab
          </button>
        </div>
      </div>
    </div>
  );
};