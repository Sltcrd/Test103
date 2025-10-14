import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-enpoint';
import { EfficiencyRecord } from '../domain/model/efficiency-record.entity';
import { EfficiencyRecordsAssembler } from './efficiency-records-assembler';
import { EfficiencyRecordResource, EfficiencyRecordsResponse } from './efficiency-records-response';

export class EfficiencyRecordsApiEndpoint extends BaseApiEndpoint<
  EfficiencyRecord,
  EfficiencyRecordResource,
  EfficiencyRecordsResponse,
  EfficiencyRecordsAssembler
> {
  constructor(http: HttpClient) {
    super(http, `${environment.serverUrl}/efficiency-records`, new EfficiencyRecordsAssembler());
  }
}
