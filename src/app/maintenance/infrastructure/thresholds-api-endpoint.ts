import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-enpoint';
import { Threshold } from '../domain/model/threshold.entity';
import { ThresholdResource, ThresholdsResponse } from './thresholds-response';
import { ThresholdsAssembler } from './thresholds-assembler';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export class ThresholdsApiEndpoint extends BaseApiEndpoint<Threshold, ThresholdResource, ThresholdsResponse, ThresholdsAssembler> {
  constructor(http: HttpClient) {
    super(http, `${environment.serverUrl}/thresholds`, new ThresholdsAssembler());
  }
}
