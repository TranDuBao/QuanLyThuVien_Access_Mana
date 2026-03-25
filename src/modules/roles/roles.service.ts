import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PermissionsService } from '../permissions/permissions.service';
import { CreateRoleDto } from './dto/role.dto';
import { Role } from './entities/role.entity';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly rolesRepo: Repository<Role>,
    private readonly permissionsService: PermissionsService,
  ) {}

  async create(dto: CreateRoleDto): Promise<Role> {
    const role = this.rolesRepo.create({
      name: dto.name,
      description: dto.description,
    });
    role.permissions = await this.permissionsService.findByIds(dto.permissionIds || []);
    return this.rolesRepo.save(role);
  }

  async findAll(): Promise<Role[]> {
    return this.rolesRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findByName(name: string): Promise<Role | null> {
    return this.rolesRepo.findOne({ where: { name } });
  }

  async findByIds(ids: string[]): Promise<Role[]> {
    if (!ids?.length) {
      return [];
    }
    return this.rolesRepo.findBy(ids.map((id) => ({ id })));
  }
}
