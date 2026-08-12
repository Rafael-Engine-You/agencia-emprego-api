import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToOne,
  JoinColumn,
} from "typeorm";
import { UsuarioModel } from "../usuario/usuario.model";

@Entity("agencias")
export class Agencia {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column({ length: 150 })
  nome: string;

  @Column({ name: "nome_fantasia", length: 150, nullable: true })
  nomeFantasia?: string;

  @Column({ length: 14, nullable: true })
  cnpj?: string;

  @Column({ length: 150 })
  email: string;

  @Column({ length: 20, nullable: true })
  telefone?: string;

  @Column({ length: 20, nullable: true })
  whatsapp?: string;

  @Column({ length: 200, nullable: true })
  site?: string;

  @Column({ length: 8, nullable: true })
  cep?: string;

  @Column({ length: 200, nullable: true })
  endereco?: string;

  @Column({ length: 20, nullable: true })
  numero?: string;

  @Column({ length: 100, nullable: true })
  complemento?: string;

  @Column({ length: 100, nullable: true })
  bairro?: string;

  @Column({ length: 100, nullable: true })
  cidade?: string;

  @Column({ length: 2, nullable: true })
  estado?: string;

  @Column({ name: "usuario_id", unique: true })
  usuarioId: string;

  @OneToOne(() => UsuarioModel, { onDelete: "CASCADE" })
  @JoinColumn({ name: "usuario_id" })
  usuario: UsuarioModel;

  @Column({ default: true })
  ativo: boolean;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;
}
