const db = require("../db")


 class OrdemServico{

    async findAll(){
        try {
            const ordens = await db.select("id","cliente_nome","equipamento", "descricao_problema", "status", "data_criacao").table('ordens_servico')
            return {validated: true, values:ordens}
        } catch (error) {
            return {validated: false, error: error}
        }
           }



    async create(cliente_nome, equipamento, descricao_problema,status){
        try{
            await db.insert({cliente_nome, equipamento, descricao_problema,status}).table("ordens_servico")
            return {validated:true}
        }catch(error){
            return {validated: false, error: error}
        }
    }

    async update(){

     

    }

    async delete(){
       
    
    }

   

}   

module.exports = new OrdemServico()