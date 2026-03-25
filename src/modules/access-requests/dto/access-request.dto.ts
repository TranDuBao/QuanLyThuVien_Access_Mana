import { IsEnum, IsInt, Min } from 'class-validator';
import { AccessRequestStatus } from '../entities/access-request.entity';

export class CreateAccessRequestDto {
  @IsInt()
  @Min(1)
  userId: number;

  @IsInt()
  @Min(1)
  documentId: number;
}

export class UpdateAccessRequestStatusDto {
  @IsEnum(AccessRequestStatus)
  status: AccessRequestStatus;
}
