import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Permission } from '../permissions/entities/permission.entity';
import { PermissionsModule } from '../permissions/permissions.module';
import { User } from '../users/entities/user.entity';
import { RbacSeedService } from './rbac-seed.service';
import { Role } from './entities/role.entity';
import { RolesController } from './roles.controller';
import { RolesService } from './roles.service';

@Module({
  imports: [TypeOrmModule.forFeature([Role, Permission, User]), PermissionsModule],
  controllers: [RolesController],
  providers: [RolesService, RbacSeedService],
  exports: [RolesService],
})
export class RolesModule {}
