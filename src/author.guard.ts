import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Observable } from "rxjs/internal/Observable";

@Injectable()
export class AuthorGuard implements CanActivate {
    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest();
        const userRole = request.headers['x-role'];

        if (userRole !== 'author') {
            throw new ForbiddenException('Bạn không có quyền truy cập vào tài nguyên này');
        }

        return true;
    }
}