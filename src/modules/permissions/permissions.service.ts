import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePermissionDto } from './dto/permission.dto';
import { Permission } from './entities/permission.entity';

@Injectable()
export class PermissionsService {
  constructor(
    @InjectRepository(Permission)
    private readonly permissionsRepo: Repository<Permission>,
  ) {}

  async create(dto: CreatePermissionDto): Promise<Permission> {
    const permission = this.permissionsRepo.create(dto);
    return this.permissionsRepo.save(permission);
  }

  async findAll(): Promise<Permission[]> {
    return this.permissionsRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findByIds(ids: string[]): Promise<Permission[]> {
    if (!ids?.length) {
      return [];
    }
    return this.permissionsRepo.findBy(ids.map((id) => ({ id })));
  }
}
