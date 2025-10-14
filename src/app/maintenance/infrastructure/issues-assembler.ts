import { BaseAssembler } from '../../shared/infrastructure/base-assembler';
import { Issue } from '../domain/model/issue.entity';
import { IssueResource, IssuesResponse } from './issues-response';

/**
 * @summary Assembler for converting between Issue entities and resources.
 * @author Tu Nombre y Apellido
 */
export class IssuesAssembler implements BaseAssembler<Issue, IssueResource, IssuesResponse> {
  toEntityFromResource(resource: IssueResource): Issue {
    return new Issue({
      id: resource.id,
      busId: resource.busId,
      issueType: resource.issueType,
      registeredAt: resource.registeredAt,
    });
  }

  toResourceFromEntity(entity: Issue): IssueResource {
    return {
      id: entity.id,
      busId: entity.busId,
      issueType: entity.issueType,
      registeredAt: entity.registeredAt,
    };
  }

  toEntitiesFromResponse(response: IssuesResponse): Issue[] {
    return response.issues.map(resource => this.toEntityFromResource(resource));
  }
}
