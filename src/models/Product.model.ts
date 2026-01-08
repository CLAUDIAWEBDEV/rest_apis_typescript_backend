import { Table, Column, Model, DataType, Default } from "sequelize-typescript"

@Table({
    tableName: "products"
})


//Para heredar clases del modelo
class Product extends Model {
    @Column({
        type: DataType.STRING(100)
    })
    declare name: string

    @Column({
           //type: DataType.FLOAT(6, 2)
        type: DataType.DECIMAL(6, 2),
            get() {
        const raw = this.getDataValue('price');
        return Number(raw);  // convierte string a number
    }
    })
    declare price: number
    @Default(true)
    @Column({
        type: DataType.BOOLEAN
    })
    declare availability: boolean
}

export default Product