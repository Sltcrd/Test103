import { BaseEntity } from '../../../shared/infrastructure/base-entity';

/**
 * @summary Represents a fuel efficiency threshold.
 * @author Tu Nombre y Apellido
 */
export class Threshold implements BaseEntity {
  id: number;
  fuelTankType: string;
  minAverage: number;
  maxAverage: number;

  constructor(data: Partial<Threshold>) {
    this.id = data.id || 0;
    this.fuelTankType = data.fuelTankType || '';
    this.minAverage = data.minAverage || 0;
    this.maxAverage = data.maxAverage || 0;
  }
}
