import { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import { EfficiencyRecord } from '../domain/model/efficiency-record.entity';
import { EfficiencyRecordResource, EfficiencyRecordsResponse } from './efficiency-records-response';

export class EfficiencyRecordsAssembler implements BaseAssembler<EfficiencyRecord, EfficiencyRecordResource, EfficiencyRecordsResponse> {
  toEntityFromResource(resource: EfficiencyRecordResource): EfficiencyRecord {
    return new EfficiencyRecord(resource);
  }
  toResourceFromEntity(entity: EfficiencyRecord): EfficiencyRecordResource {
    return {
      id: entity.id,
      busId: entity.busId,
      fuelTankType: entity.fuelTankType,
      averageKmPerGallon: entity.averageKmPerGallon,
      calculatedAt: entity.calculatedAt,
    };
  }
  toEntitiesFromResponse(response: EfficiencyRecordsResponse): EfficiencyRecord[] {
    return response['efficiency-records'].map(resource => this.toEntityFromResource(resource));
  }
}
