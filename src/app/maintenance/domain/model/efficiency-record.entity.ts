import { BaseEntity } from '../../../shared/infrastructure/base-entity';

/**
 * @summary Represents an Efficiency Record entity.
 * @author Tu Nombre y Apellido
 */
export class EfficiencyRecord implements BaseEntity {
  id: number;
  busId: string;
  fuelTankType: string;
  averageKmPerGallon: number;
  calculatedAt: string;

  constructor(record: Partial<EfficiencyRecord>) {
    this.id = record.id || 0;
    this.busId = record.busId || '';
    this.fuelTankType = record.fuelTankType || '';
    this.averageKmPerGallon = record.averageKmPerGallon || 0;
    this.calculatedAt = record.calculatedAt || new Date().toISOString();
  }
}
