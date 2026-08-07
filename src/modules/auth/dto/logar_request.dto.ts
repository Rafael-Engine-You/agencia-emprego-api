import { IsEmail, IsNotEmpty, MinLength, minLength } from "class-validator"

export class LogarRequestDto {
    
    @IsEmail({}, {message: "Email inválido"})
    @IsNotEmpty({message: "Campo obrigatório"})
    email: string

    @IsNotEmpty({message: "Campo obrigatório"})
    @MinLength(6)
    senha: string


}