import { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import { Threshold } from '../domain/model/threshold.entity';
import { ThresholdResource, ThresholdsResponse } from './thresholds-response';

export class ThresholdsAssembler implements BaseAssembler<Threshold, ThresholdResource, ThresholdsResponse> {
  toEntityFromResource(resource: ThresholdResource): Threshold {
    return new Threshold(resource);
  }
  toResourceFromEntity(entity: Threshold): ThresholdResource {
    return {
      id: entity.id,
      fuelTankType: entity.fuelTankType,
      minAverage: entity.minAverage,
      maxAverage: entity.maxAverage,
    };
  }
  toEntitiesFromResponse(response: ThresholdsResponse): Threshold[] {
    return response.thresholds.map(resource => this.toEntityFromResource(resource));
  }
}
