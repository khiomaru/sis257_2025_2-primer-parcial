import { IsDateString, IsDefined, IsInt, IsNotEmpty, IsString } from 'class-validator';

export class CreateProductoDto {
  @IsDefined({ message: 'El campo id del categoria debe estar definido' })
  @IsInt({ message: 'El campo id del categoria debe ser numérico' })
  idCategoria: number;

  @IsDefined({ message: 'El campo codigo debe estar definido' })
  @IsInt({ message: 'El campo codigo debe ser numérico' })
  codigo: number;

  @IsNotEmpty({ message: 'El campo nombre no debe estar vacío' })
  @IsString({ message: 'El campo nombre debe ser de tip cadena' })
  descripcion: string;

  @IsDefined({ message: 'El campo fecha de vencimiento debe estar definido' })
  @IsDateString({}, { message: 'El campo fecha de vencimiento debe ser una fecha válida' })
  fechaVencimiento: Date;
}
