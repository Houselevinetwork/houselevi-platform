// src/user-and-monetization/user/user.controller.ts - FIXED (Only existing fields)
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  Request,
  Logger,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { UserService } from './user.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { AdminCreateUserDto, AdminUpdateUserDto } from './dto/admin-user.dto';
import { IsOptional, IsString, MinLength } from 'class-validator';

// DTO for updating profile
class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  firstName?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  lastName?: string;
}

@Controller('users')
export class UserController {
  private readonly logger = new Logger(UserController.name);

  constructor(private readonly userService: UserService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async create(@Body() createUserDto: AdminCreateUserDto) {
    return this.userService.create({
      ...createUserDto,
      roleId: new Types.ObjectId(createUserDto.roleId),
    });
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async findAll() {
    return this.userService.findAll();
  }

  // ✅ GET /users/profile - Must come BEFORE :id route
  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getProfile(@Request() req) {
    const user = await this.userService.findById(req.user.userId);
    
    if (!user) {
      return {
        success: false,
        message: 'User not found'
      };
    }

    // ✅ Only includes fields that EXIST in your User schema
    return {
      success: true,
      profile: {
        id: user._id.toString(),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        emailVerified: user.emailVerified,
        isPremium: user.isPremium,
        subscriptionStatus: user.subscriptionStatus,
        isActive: user.isActive,
        lastLoginAt: user.lastLoginAt,
      }
    };
  }

  // ✅ PATCH /users/profile - Update user profile
  @Patch('profile')
  @UseGuards(JwtAuthGuard)
  async updateProfile(@Request() req, @Body() updateDto: UpdateProfileDto) {
    const userId = req.user.userId;
    
    try {
      // Update user profile
      const updatedUser = await this.userService.update(userId, updateDto);
      
      if (!updatedUser) {
        return {
          success: false,
          message: 'User not found'
        };
      }
      
      return {
        success: true,
        message: 'Profile updated successfully',
        user: {
          id: updatedUser._id.toString(),
          firstName: updatedUser.firstName,
          lastName: updatedUser.lastName,
          email: updatedUser.email,
          isPremium: updatedUser.isPremium,
          subscriptionStatus: updatedUser.subscriptionStatus,
        }
      };
    } catch (error) {
      this.logger.error(`Failed to update profile for ${userId}: ${error.message}`, error.stack);
      return {
        success: false,
        message: 'Failed to update profile',
      };
    }
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async findOne(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async update(@Param('id') id: string, @Body() updateUserDto: AdminUpdateUserDto) {
    const { roleId, ...rest } = updateUserDto;
    return this.userService.updateUser(id, {
      ...rest,
      ...(roleId ? { roleId: new Types.ObjectId(roleId) } : {}),
    });
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  async remove(@Param('id') id: string) {
    await this.userService.deleteUser(id);
    return { success: true, message: 'User deleted successfully' };
  }
}