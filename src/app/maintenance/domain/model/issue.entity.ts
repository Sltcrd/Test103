import { BaseEntity } from '../../../shared/infrastructure/base-entity';

/**
 * @summary Represents a reported issue for a bus.
 * @author Tu Nombre y Apellido
 */
export class Issue implements BaseEntity {
  id: number;
  busId: string;
  issueType: string;
  registeredAt: string;

  constructor(data: Partial<Issue>) {
    this.id = data.id || 0;
    this.busId = data.busId || '';
    this.issueType = data.issueType || 'Fuel Tank Issue';
    this.registeredAt = data.registeredAt || new Date().toISOString();
  }
}
