import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
})
export class PortfolioComponent implements AfterViewInit {
  projects = [
    {
      title: "Stage de fin d'études | Lynx-ERP - Sfax, Tunisie",
      date: 'Févr 2024 – Juil 2024',
      description:
        "Développement d'une application web optimisant la gestion des productions pour réduire les coûts et améliorer le flux de production.",
      tech: [
        'Angular 17',
        'DevExtreme',
        'ASP.NET',
        'C# 11',
        'SQL Server',
        'Git',
        'GitHub',
      ],
      image: 'assets/images/Projects/Capture.png',
    },
    {
      title: 'Stage professionnel | All Soft Multimédia (ASM) - Sfax, Tunisie',
      date: 'Aout 2023 - Sep 2023',
      description:
        "Développement d'une application web pour la gestion de covoiturage permettant aux utilisateurs de proposer et de rechercher des covoiturages.",
      tech: ['Angular 16', 'Laravel 10', 'PHP 8', 'MySQL', 'Git', 'GitHub'],
      image: '/assets/images/Projects/Capture2.png',
    },
    {
      title: "Stage de fin d'année | Logicom - Sfax, Tunisie",
      date: 'Févr 2023 – Juin 2023',
      description:
        "Développement d'une application web et mobile pour la gestion des paies du personnel pour le client SOS.",
      tech: [
        'ASP.NET',
        'React 18',
        'Flutter 3',
        'C# 11',
        'Dart 2',
        'MySQL',
        'Git',
        'GitHub',
      ],
      image: '/assets/images/Projects/Capture3.png',
    },
    {
      title:
        "Stage de fin d'études | Institut supérieur des études technologiques (ISET) - Sfax, Tunisie",
      date: 'Février 2021 - Juin 2021',
      description:
        "Développement d'une application web et mobile de gestion de livraison des colis pour gérer l’acheminement des colis reçus d’un expéditeur vers un destinataire.",
      tech: [
        'Laravel 8',
        'Angular 11',
        'Ionic 5',
        'PHP 8',
        'MySQL',
        'Git',
        'GitHub',
      ],
      image: '/assets/images/Projects/Capture4.png',
    },

    {
      title: 'Stage professionnel | All Soft Multimédia (ASM) - Sfax, Tunisie',
      date: 'Février 2021 - Juin 2021',
      description:
        "Développement d'une application web de gestion des reclamations qui aide les gens à communiquer avec la municipalité et permettant d'exprimer leurs plaintes en ligne.",
      tech: ['Laravel 6', 'Angular 9', 'PHP 7', 'MySQL', 'Git', 'GitHub'],
      image: '/assets/images/Projects/Capture5.png',
    },
  ];

  ngAfterViewInit() {
    const items = document.querySelectorAll('.portfolio-item');
    items.forEach((item, i) => {
      setTimeout(() => item.classList.add('animate'), i * 150);
    });
  }
}
