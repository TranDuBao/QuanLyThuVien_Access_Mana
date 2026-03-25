import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { Permission } from '../permissions/entities/permission.entity';
import { User } from '../users/entities/user.entity';
import { Role } from './entities/role.entity';

@Injectable()
export class RbacSeedService implements OnModuleInit {
  private readonly logger = new Logger(RbacSeedService.name);

  constructor(
    @InjectRepository(Permission)
    private readonly permissionRepo: Repository<Permission>,
    @InjectRepository(Role)
    private readonly roleRepo: Repository<Role>,
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async onModuleInit() {
    const booksView = await this.ensurePermission('books.view', 'books', 'view', 'Xem sách');
    const booksManage = await this.ensurePermission(
      'books.manage',
      'books',
      'manage',
      'Quản lý sách',
    );
    const systemManage = await this.ensurePermission(
      'system.manage',
      'system',
      'manage',
      'Quản lý toàn bộ hệ thống',
    );

    const student = await this.ensureRole('student', [booksView]);
    const librarian = await this.ensureRole('librarian', [booksView, booksManage]);
    const admin = await this.ensureRole('admin', [booksView, booksManage, systemManage]);

    await this.ensureAdminUser(admin);
    await this.ensureUserWithRole({
      email: process.env.LIBRARIAN_EMAIL || 'librarian@library.local',
      username: process.env.LIBRARIAN_USERNAME || 'librarian',
      firstName: 'Library',
      lastName: 'Staff',
      password: process.env.LIBRARIAN_PASSWORD || 'Librarian@123',
      role: librarian,
    });
    await this.ensureUserWithRole({
      email: process.env.STUDENT_EMAIL || 'student@library.local',
      username: process.env.STUDENT_USERNAME || 'student',
      firstName: 'Default',
      lastName: 'Student',
      password: process.env.STUDENT_PASSWORD || 'Student@123',
      role: student,
    });

    this.logger.log(
      `RBAC seeded: roles=${[admin.name, librarian.name, student.name].join(', ')}`,
    );
  }

  private async ensurePermission(
    name: string,
    resource: string,
    action: string,
    description: string,
  ): Promise<Permission> {
    let permission = await this.permissionRepo.findOne({ where: { name } });
    if (!permission) {
      permission = this.permissionRepo.create({ name, resource, action, description });
      permission = await this.permissionRepo.save(permission);
    }
    return permission;
  }

  private async ensureRole(name: string, permissions: Permission[]): Promise<Role> {
    let role = await this.roleRepo.findOne({ where: { name } });
    if (!role) {
      role = this.roleRepo.create({ name, permissions });
    } else {
      role.permissions = permissions;
    }
    return this.roleRepo.save(role);
  }

  private async ensureAdminUser(adminRole: Role) {
    const email = process.env.ADMIN_EMAIL || 'admin@library.local';
    const username = process.env.ADMIN_USERNAME || 'admin';
    const password = process.env.ADMIN_PASSWORD || 'Admin@123';

    let adminUser = await this.userRepo.findOne({ where: { email } });
    if (!adminUser) {
      adminUser = this.userRepo.create({
        email,
        username,
        firstName: 'System',
        lastName: 'Admin',
        passwordHash: await bcrypt.hash(password, 10),
        status: 'active',
        lockUntil: null,
        lockPermanent: false,
        roles: [adminRole],
      });
      await this.userRepo.save(adminUser);
      this.logger.log(`Seeded admin user: ${email}`);
      return;
    }

    const hasAdminRole = adminUser.roles?.some((role) => role.name === 'admin');
    if (!hasAdminRole) {
      adminUser.roles = [...(adminUser.roles || []), adminRole];
      await this.userRepo.save(adminUser);
    }
  }

  private async ensureUserWithRole(input: {
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    password: string;
    role: Role;
  }) {
    let user = await this.userRepo.findOne({ where: { email: input.email } });

    if (!user) {
      user = this.userRepo.create({
        email: input.email,
        username: input.username,
        firstName: input.firstName,
        lastName: input.lastName,
        passwordHash: await bcrypt.hash(input.password, 10),
        status: 'active',
        lockUntil: null,
        lockPermanent: false,
        roles: [input.role],
      });
      await this.userRepo.save(user);
      return;
    }

    const hasRole = user.roles?.some((role) => role.name === input.role.name);
    if (!hasRole) {
      user.roles = [...(user.roles || []), input.role];
      await this.userRepo.save(user);
    }
  }
}
