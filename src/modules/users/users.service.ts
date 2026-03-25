import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcryptjs';
import { Repository } from 'typeorm';
import { RolesService } from '../roles/roles.service';
import { CreateUserDto, UpdateUserDto } from './dto/user.dto';
import { User } from './entities/user.entity';

export type SafeUser = Omit<User, 'passwordHash'>;
export type CredentialValidationResult = {
  user: SafeUser | null;
  blockReason?: string;
};

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepo: Repository<User>,
    private readonly rolesService: RolesService,
  ) {}

  async create(input: CreateUserDto): Promise<SafeUser> {
    const duplicate = await this.usersRepo.findOne({
      where: [{ email: input.email }, { username: input.username }],
    });

    if (duplicate) {
      throw new ConflictException('Email hoặc username đã tồn tại');
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const defaultStudentRole = await this.rolesService.findByName('student');
    const user = this.usersRepo.create({
      email: input.email,
      username: input.username,
      passwordHash,
      firstName: input.firstName,
      lastName: input.lastName,
      roles: defaultStudentRole ? [defaultStudentRole] : [],
    });

    const saved = await this.usersRepo.save(user);
    return this.toSafeUser(saved);
  }

  async validateCredentials(email: string, password: string): Promise<CredentialValidationResult> {
    const user = await this.usersRepo.findOne({ where: { email } });
    if (!user) {
      return { user: null };
    }

    // Automatically unlock expired temporary locks.
    if (
      user.status === 'locked' &&
      !user.lockPermanent &&
      user.lockUntil &&
      user.lockUntil.getTime() <= Date.now()
    ) {
      user.status = 'active';
      user.lockUntil = null;
      user.lockPermanent = false;
      await this.usersRepo.save(user);
    }

    if (user.status === 'inactive') {
      return {
        user: null,
        blockReason: 'Tài khoản đang ở trạng thái ngừng hoạt động.',
      };
    }

    if (user.status === 'locked') {
      if (user.lockPermanent) {
        return {
          user: null,
          blockReason: 'Tài khoản đã bị khóa vĩnh viễn.',
        };
      }

      if (user.lockUntil) {
        return {
          user: null,
          blockReason:
            'Tài khoản đang bị khóa đến ' + user.lockUntil.toLocaleString('vi-VN') + '.',
        };
      }

      return {
        user: null,
        blockReason: 'Tài khoản đang bị khóa.',
      };
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return { user: null };
    }

    return { user: this.toSafeUser(user) };
  }

  async findById(id: string): Promise<SafeUser> {
    const user = await this.usersRepo
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.roles', 'role')
      .leftJoinAndSelect('role.permissions', 'permission')
      .where('user.id = :id', { id })
      .getOne();

    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }
    return this.toSafeUser(user);
  }

  async findAll(): Promise<SafeUser[]> {
    const users = await this.usersRepo
      .createQueryBuilder('user')
      .leftJoinAndSelect('user.roles', 'role')
      .leftJoinAndSelect('role.permissions', 'permission')
      .orderBy('user.createdAt', 'DESC')
      .getMany();

    return users.map((user) => this.toSafeUser(user));
  }

  async update(id: string, dto: UpdateUserDto): Promise<SafeUser> {
    const user = await this.usersRepo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException('Không tìm thấy người dùng');
    }

    const isAdminUser = (user.roles || []).some((role) => role.name === 'admin');
    if (isAdminUser && dto.status) {
      throw new ForbiddenException('Không thể thay đổi trạng thái của tài khoản admin.');
    }

    user.firstName = dto.firstName ?? user.firstName;
    user.lastName = dto.lastName ?? user.lastName;
    user.status = dto.status ?? user.status;

    if (dto.status === 'locked') {
      if (dto.lockPermanent) {
        user.lockPermanent = true;
        user.lockUntil = null;
      } else if (dto.lockDays) {
        const lockUntil = new Date();
        lockUntil.setDate(lockUntil.getDate() + dto.lockDays);
        user.lockUntil = lockUntil;
        user.lockPermanent = false;
      } else {
        // Default lock behavior if admin chooses "locked" without details.
        user.lockPermanent = true;
        user.lockUntil = null;
      }
    }

    if (dto.status && dto.status !== 'locked') {
      user.lockUntil = null;
      user.lockPermanent = false;
    }

    if (dto.roleIds?.length) {
      user.roles = await this.rolesService.findByIds(dto.roleIds);
    }

    const saved = await this.usersRepo.save(user);
    return this.toSafeUser(saved);
  }

  private toSafeUser(user: User): SafeUser {
    const { passwordHash, ...safe } = user as User;
    return safe;
  }
}
