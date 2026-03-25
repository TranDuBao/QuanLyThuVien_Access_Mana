import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { Permissions } from '../../common/decorators/permissions.decorator';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { PermissionsGuard } from '../../common/guards/permissions.guard';
import {
  CreateAccessRequestDto,
  UpdateAccessRequestStatusDto,
} from './dto/access-request.dto';
import { AccessRequestsService } from './access-requests.service';

@Controller('access-requests')
export class AccessRequestsController {
  constructor(private readonly accessRequestsService: AccessRequestsService) {}

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Permissions('books.view')
  @Post()
  create(@Body() dto: CreateAccessRequestDto) {
    return this.accessRequestsService.create(dto);
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Permissions('books.manage')
  @Get()
  findAll() {
    return this.accessRequestsService.findAll();
  }

  @UseGuards(JwtAuthGuard, PermissionsGuard)
  @Permissions('books.manage')
  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAccessRequestStatusDto,
  ) {
    return this.accessRequestsService.updateStatus(id, dto);
  }
}
