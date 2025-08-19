import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { BranchesDTO } from 'src/dto/BranchesDTO';
import { BranchesService } from './branches.service';
import { Roles } from 'src/auth/role.decorator';
import { JwtAuthGuard } from 'src/auth/jwt.authguard';
import { RolesGuard } from 'src/auth/roles.guard';

@Controller('branches')
@UseGuards(JwtAuthGuard,RolesGuard)
export class BranchesController {
    constructor(private readonly branchesService:BranchesService){}
    @Roles('CEO')
    @Post('create_branch')
    async registerBranch(@Body() dto:BranchesDTO){
        return this.branchesService.registerBranch(dto);
    }
    @Get('getAllBranches')
    async fetchAllBranches(){
        return this.branchesService.fetchAllBranches();
    }

}
