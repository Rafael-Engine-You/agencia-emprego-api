import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioService } from '../usuario/usuario.service';
import { RegistarRequestDto } from './dto/registrar_request.dto';
import bcrypt from 'bcrypt'
import { LogarRequestDto } from './dto/logar_request.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

    constructor(
        private readonly usuarioService: UsuarioService,
        private readonly jwtService: JwtService
    ){}

    async registrarUsuario(request: RegistarRequestDto): Promise<void> {
        await this.usuarioService.addUsuario(request)
    }

    async authenticarUsuario(data: LogarRequestDto)
    : Promise<{token: string}>{
        const usuario = await this.usuarioService
                .buscarUsuarioPorEmail(data.email)
        if(!usuario) throw new BadRequestException("Usuário não encontrado")
        const validarSenha = await bcrypt.compare(data.senha, usuario.senha)
    
        if(!validarSenha) 
            throw new BadRequestException("Usuario ou senha invalida")
        
        const token = await this.jwtService.signAsync({
            sub: usuario.id
        })

        return { token }
    }
}

