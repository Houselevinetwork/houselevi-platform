import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { RoleService } from './role.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateRoleDto } from './dto/role.dto';

@Controller('roles')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async createRole(@Body() dto: CreateRoleDto) {
    return this.roleService.createRole(
      dto.name,
      dto.description || '',
      dto.permissions || [],
    );
  }

  @Get()
  async findAll() {
    return this.roleService.findAll();
  }
}