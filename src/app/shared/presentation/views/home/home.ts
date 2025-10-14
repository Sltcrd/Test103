import { Component, computed, inject, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { TranslateModule } from '@ngx-translate/core';
// CORRECCIÓN: La ruta correcta para salir de shared/presentation/views/home/ hasta app/
import { MaintenanceStore } from '../../../../maintenance/application/maintenance.store';
import { FuelTankTypeEfficiency } from '../../../../analytics/presentation/components/fuel-tank-type-efficiency/fuel-tank-type-efficiency';

/**
 * @summary The home page of the application, displaying the analytics dashboard.
 * @author Tu Nombre y Apellido
 */
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, MatGridListModule, FuelTankTypeEfficiency, TranslateModule],
  templateUrl: './home.html',
})
export class Home {
  private store: MaintenanceStore;
  fuelTankTypes: Signal<string[]>;

  constructor() {
    this.store = inject(MaintenanceStore);
    this.fuelTankTypes = computed(() =>
      this.store.thresholds().map(t => t.fuelTankType)
    );
  }
}
