import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SiteService } from '../../services/site.service';
import { Site } from '../../models/site';

@Component({
  selector: 'app-site-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './site-list.component.html',
  styleUrl: './site-list.component.css'
})
export class SiteListComponent implements OnInit {
  sites: Site[] = [];
  loading = false;
  error: string | null = null;

  constructor(private siteService: SiteService) {}

  ngOnInit(): void {
    this.loadSites();
  }

  loadSites(): void {
    this.loading = true;
    this.error = null;
    
    this.siteService.getSites().subscribe({
      next: (sites) => {
        this.sites = sites;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los sitios. Por favor, intenta de nuevo.';
        this.loading = false;
        console.error('Error loading sites:', err);
      }
    });
  }

  toggleSite(site: Site): void {
    const newStatus = !site.enabled;
    
    this.siteService.updateSiteStatus(site.id, newStatus).subscribe({
      next: (updatedSite) => {
        // Actualizar el sitio en la lista
        const index = this.sites.findIndex(s => s.id === site.id);
        if (index !== -1) {
          this.sites[index] = updatedSite;
        }
      },
      error: (err) => {
        // Revertir el cambio en caso de error
        site.enabled = !newStatus;
        this.error = 'Error al actualizar el sitio. Por favor, intenta de nuevo.';
        console.error('Error updating site:', err);
      }
    });
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'online':
        return 'status-online';
      case 'offline':
        return 'status-offline';
      case 'maintenance':
        return 'status-maintenance';
      default:
        return 'status-unknown';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'online':
        return 'En línea';
      case 'offline':
        return 'Fuera de línea';
      case 'maintenance':
        return 'Mantenimiento';
      default:
        return 'Desconocido';
    }
  }
}
