import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  AccessRequest,
  AccessRequestStatus,
} from './entities/access-request.entity';
import {
  CreateAccessRequestDto,
  UpdateAccessRequestStatusDto,
} from './dto/access-request.dto';

@Injectable()
export class AccessRequestsService {
  constructor(
    @InjectRepository(AccessRequest)
    private readonly accessRequestsRepo: Repository<AccessRequest>,
  ) {}

  async create(dto: CreateAccessRequestDto): Promise<AccessRequest> {
    const request = this.accessRequestsRepo.create({
      userId: dto.userId,
      documentId: dto.documentId,
      status: AccessRequestStatus.PENDING,
      approvedAt: null,
    });

    return this.accessRequestsRepo.save(request);
  }

  async findAll(): Promise<AccessRequest[]> {
    return this.accessRequestsRepo.find({ order: { requestedAt: 'DESC' } });
  }

  async updateStatus(
    id: number,
    dto: UpdateAccessRequestStatusDto,
  ): Promise<AccessRequest> {
    const request = await this.accessRequestsRepo.findOne({ where: { id } });
    if (!request) {
      throw new NotFoundException('Không tìm thấy yêu cầu cấp quyền');
    }

    request.status = dto.status;
    request.approvedAt =
      dto.status === AccessRequestStatus.APPROVED ? new Date() : null;

    return this.accessRequestsRepo.save(request);
  }
}
