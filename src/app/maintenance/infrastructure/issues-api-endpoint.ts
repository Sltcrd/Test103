import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-enpoint';
import { Issue } from '../domain/model/issue.entity';
import { IssuesAssembler } from './issues-assembler';
import { IssueResource, IssuesResponse } from './issues-response';

/**
 * @summary API endpoint for managing issues.
 * @author Tu Nombre y Apellido
 */
export class IssuesApiEndpoint extends BaseApiEndpoint<
  Issue,
  IssueResource,
  IssuesResponse,
  IssuesAssembler
> {
  constructor(http: HttpClient) {
    super(http, `${environment.serverUrl}/issues`, new IssuesAssembler());
  }
}
