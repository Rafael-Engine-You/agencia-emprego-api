import {
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Agencia } from "./agencia.model";
import { CriarAgenciaRequestDto } from "./dto/criar_agencia_request.dto";
import { AtualizarAgenciaRequestDto } from "./dto/atualizar_agencia_request.dto";

@Injectable()
export class AgenciaService {
  constructor(
    @InjectRepository(Agencia)
    private readonly agenciaRepository: Repository<Agencia>,
  ) {}

  async create(
    usuarioId: string,
    dto: CriarAgenciaRequestDto,
  ): Promise<Agencia> {
    const existingAgencia = await this.findByUserId(usuarioId);
    if (existingAgencia) {
      throw new ConflictException(
        "O usuário já possui uma agência cadastrada.",
      );
    }

    const agencia = this.agenciaRepository.create({
      ...dto,
      usuarioId,
    });

    return await this.agenciaRepository.save(agencia);
  }

  async findMyAgency(usuarioId: string): Promise<Agencia> {
    const agencia = await this.findByUserId(usuarioId);
    if (!agencia) {
      throw new NotFoundException(
        "Agência não encontrada para o usuário autenticado.",
      );
    }
    return agencia;
  }

  async updateMyAgency(
    usuarioId: string,
    dto: AtualizarAgenciaRequestDto,
  ): Promise<Agencia> {
    const agencia = await this.findMyAgency(usuarioId);
    Object.assign(agencia, dto);
    return await this.agenciaRepository.save(agencia);
  }

  async findByUserId(usuarioId: string): Promise<Agencia | null> {
    return await this.agenciaRepository.findOne({ where: { usuarioId } });
  }
}
