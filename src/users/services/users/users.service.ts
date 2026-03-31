import { Injectable } from '@nestjs/common';
import { SearializedUser, User } from '../../types';
import { CreateUserDto } from 'src/users/dtos/CreateUser.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User as UserEntity } from 'src/typeorm';
import { Repository } from 'typeorm';
// import { plainToClass } from 'class-transformer';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(UserEntity)
        private readonly userRepository: Repository<UserEntity>,
    ) {}

    private users: User[] = [];

    // getUsers() {
    //     return this.users.map((user) => plainToClass(SearializedUser, user));
    // }

    getUsers() {
        return this.users.map((user) => new SearializedUser(user));
    }

    getUserByUsername(username: string) {
        return this.users.find((user) => user.username === username);
    }

    getUserById(id: number) {
        return this.users.find((user) => user.id === id);
    }

    createUser(createUserDto: CreateUserDto) {
        const newUser = this.userRepository.create(createUserDto);
        return this.userRepository.save(newUser);
    }
}
