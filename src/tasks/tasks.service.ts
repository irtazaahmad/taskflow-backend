import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task } from './schemas/task.schema.js';
import { CreateTaskDto } from './dto/create-task.dto.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name)
    private readonly taskModel: Model<Task>,
  ) {}

  async getAllTasks(userId: string): Promise<Task[]> {
    return this.taskModel.find({ user: userId }).exec();
  }

  async getTaskById(id: string, userId: string): Promise<Task> {
    const task = await this.taskModel.findOne({ _id: id, user: userId }).exec();

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  async createTask(
    createTaskDto: CreateTaskDto,
    userId: string,
  ): Promise<Task> {
    return this.taskModel.create({
      ...createTaskDto,
      user: userId,
    });
  }

  async updateTask(
    id: string,
    updateTaskDto: UpdateTaskDto,
    userId: string,
  ): Promise<Task> {
    const updatedTask = await this.taskModel
      .findOneAndUpdate({ _id: id, user: userId }, updateTaskDto, {
        returnDocument: 'after',
        runValidators: true,
      })
      .exec();

    if (!updatedTask) {
      throw new NotFoundException('Task not found');
    }

    return updatedTask;
  }

  async deleteTask(id: string, userId: string): Promise<void> {
    const deletedTask = await this.taskModel
      .findOneAndDelete({ _id: id, user: userId })
      .exec();

    if (!deletedTask) {
      throw new NotFoundException('Task not found');
    }
  }
}
