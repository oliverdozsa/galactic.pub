import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Project {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  status: 'live' | 'beta' | 'wip';
  url: string;
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      id: 'recps-app',
      name: 'recps.app',
      tagline: 'Smart recipe search',
      description:
        'Search recipes by what you have — or what you want to avoid. Filter by included and excluded ingredients, prep time, number of ingredients, and more advanced criteria.',
      tags: ['Recipes', 'Search', 'Filters'],
      status: 'live',
      url: 'https://recps.app',
    },
    {
      id: 'choraforge',
      name: 'ChoraForge',
      tagline: 'Gamified task management',
      description:
        'A task management system that plays like a trading card game — turn your to-dos into cards, build decks of quests, and level up by getting things done.',
      tags: ['Productivity', 'Gamification', 'TCG'],
      status: 'live',
      url: 'https://choraforge.galactic.pub',
    },
    {
      id: 'constella',
      name: 'Constella',
      tagline: 'Decentralized peer-to-peer marketplace',
      description:
        'A marketplace of personal shops and trusted communities on Stellar. Smart contracts enforce ownership, handle listings and payments, while descriptions and images live on IPFS — no application backend or database. Currently running on testnet.',
      tags: ['Marketplace', 'Stellar', 'IPFS'],
      status: 'beta',
      url: 'https://constella.galactic.pub',
    },
  ];

  readonly statusLabel: Record<Project['status'], string> = {
    live: 'Live',
    beta: 'Beta',
    wip: 'In progress',
  };

  readonly statusColor: Record<Project['status'], string> = {
    live: '#16a34a',
    beta: '#7c3aed',
    wip: '#d97706',
  };

  readonly statusBg: Record<Project['status'], string> = {
    live: '#f0fdf4',
    beta: '#f5f3ff',
    wip: '#fffbeb',
  };

  readonly statusDot: Record<Project['status'], string> = {
    live: '#22c55e',
    beta: '#8b5cf6',
    wip: '#f59e0b',
  };
}
