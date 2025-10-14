import { BaseResource, BaseResponse } from '../../shared/infrastructure/base-response';

export interface IssueResource extends BaseResource {
  busId: string;
  issueType: string;
  registeredAt: string;
}

export interface IssuesResponse extends BaseResponse {
  issues: IssueResource[];
}
