import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm"

@Entity("usuarios")
export class UsuarioModel {
    
    @PrimaryGeneratedColumn('uuid')
    id:string

    @Column()
    nome: string

    @Column()
    email: string

    @Column()
    senha: string

    @Column({ name: "url_foto"})
    urlFoto:string

    @CreateDateColumn({name: "dt_cadastro"})
    dataCadastro:string
}