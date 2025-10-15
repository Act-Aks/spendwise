import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    Query,
    Request,
    UseGuards,
} from '@nestjs/common'
import { AuthGuard } from '../auth/auth.guard'
import { User } from '../users/users.type'
import { CreateExpenseDto } from './dto/create-expense.dto'
import { UpdateExpenseDto } from './dto/update-expense.dto'
import { ExpenseService } from './expense.service'

@Controller('expense')
export class ExpenseController {
    constructor(private readonly expenseService: ExpenseService) {}

    @UseGuards(AuthGuard)
    @Post()
    create(@Body() createExpenseDto: CreateExpenseDto, @Request() req: { user: User }) {
        return this.expenseService.create(createExpenseDto, req.user.sub)
    }

    @UseGuards(AuthGuard)
    @Get()
    findAll(
        @Request() req: { user: User },
        @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
        @Query('skip', new ParseIntPipe({ optional: true })) skip?: number,
    ) {
        return this.expenseService.findAll({ limit: limit ?? 10, skip: skip ?? 0 }, req.user.sub)
    }

    @UseGuards(AuthGuard)
    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number, @Request() req: { user: User }) {
        return this.expenseService.findOne(id, req.user.sub)
    }

    @UseGuards(AuthGuard)
    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateExpenseDto: UpdateExpenseDto,
        @Request() req: { user: User },
    ) {
        return this.expenseService.update(id, updateExpenseDto, req.user.sub)
    }

    @UseGuards(AuthGuard)
    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number, @Request() req: { user: User }) {
        return this.expenseService.remove(id, req.user.sub)
    }
}
