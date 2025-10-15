import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common'
import { Logger } from 'nestjs-pino'
import { PrismaService } from '../prisma.service'
import { CreateExpenseDto } from './dto/create-expense.dto'
import { UpdateExpenseDto } from './dto/update-expense.dto'

@Injectable()
export class ExpenseService {
    constructor(
        private readonly prismaService: PrismaService,
        private readonly logger: Logger,
    ) {}

    async create(createExpenseDto: CreateExpenseDto, userId: number) {
        const expense = await this.prismaService.expense.create({ data: { ...createExpenseDto, userId } })
        this.logger.log(`New expense has been created: ${expense.id}`)
        return expense
    }

    async findAll({ limit, skip }: { limit: number; skip: number }, userId: number) {
        const expenses = await this.prismaService.expense.findMany({ skip, take: limit, where: { userId } })
        this.logger.log(`All expenses for user: ${userId}`)
        return expenses
    }

    async findOne(id: number, userId: number) {
        const expense = await this.prismaService.expense.findFirst({ where: { id } })
        if (!expense) {
            this.logger.log(`Not found expense with id: ${id}`)
            throw new NotFoundException('Not found!')
        }
        if (expense?.userId !== userId) {
            this.logger.log(`Found expense is not for the user: ${userId}`)
            throw new ForbiddenException('Not allowed!')
        }
        return expense
    }

    async update(id: number, updateExpenseDto: UpdateExpenseDto, userId: number) {
        await this.findOne(id, userId)
        const updatedExpense = await this.prismaService.expense.update({ data: updateExpenseDto, where: { id } })
        this.logger.log(`Expense updated: ${id}`)
        return updatedExpense
    }

    async remove(id: number, userId: number) {
        try {
            return await this.prismaService.expense.delete({ where: { id, userId } })
        } catch (_error: unknown) {
            // if (error instanceof 'PrismaClientKnownRequestError' && error?.code === 'P2025') {
            //     throw new ForbiddenException()
            // }
            throw new ForbiddenException()
        }
    }
}
