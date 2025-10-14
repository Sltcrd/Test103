import { BaseResource, BaseResponse } from '../../shared/infrastructure/base-response';

export interface EfficiencyRecordResource extends BaseResource {
  busId: string;
  fuelTankType: string;
  averageKmPerGallon: number;
  calculatedAt: string;
}

export interface EfficiencyRecordsResponse extends BaseResponse {
  'efficiency-records': EfficiencyRecordResource[];
}
