import { Request, Response, NextFunction } from "express"
import {
    LoginUserRequest,
    RegisterUserRequest,
    UserResponse,
} from "../models/user-model"
import { UserService } from "../services/user-service"
import { TodoService } from "../services/todo-service"
import { UserRequest } from "../models/user-request-model"

export class UserController {
    static async register(req: Request, res: Response, next: NextFunction) {
        try {
            const request: RegisterUserRequest = req.body as RegisterUserRequest
            const response: UserResponse = await UserService.register(request)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async login(req: Request, res: Response, next: NextFunction) {
        try {
            const request: LoginUserRequest = req.body as LoginUserRequest
            const response: UserResponse = await UserService.login(request)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }

    static async getTodo(req: UserRequest, res: Response, next: NextFunction) {
        try {
            const todoListId = Number(req.params.todoListId)

            const response = await TodoService.getTodo(req.user!, todoListId)

            res.status(200).json({
                data: response,
            })
        } catch (error) {
            next(error)
        }
    }
}