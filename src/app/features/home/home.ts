import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Agent } from '../../core/models/agent.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class HomeComponent {
  agents: Agent[] = [
    {
      id: 'writing',
      name: 'Agente de Escritura',
      description: 'Redacta correos, mensajes y textos con el tono perfecto usando IA.',
      icon: '✍️',
      category: 'writing',
      available: true,
      badge: 'Disponible',
    },
    {
      id: 'research',
      name: 'Agente de Investigación',
      description: 'Busca, resume y sintetiza información de cualquier tema.',
      icon: '🔍',
      category: 'research',
      available: false,
      badge: 'Próximamente',
    },
    {
      id: 'coding',
      name: 'Agente de Código',
      description: 'Genera, revisa y explica código en múltiples lenguajes.',
      icon: '💻',
      category: 'coding',
      available: false,
      badge: 'Próximamente',
    },
  ];
}