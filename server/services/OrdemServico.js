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

    async findById(id){
      try {
        const ordem = await db.select("id","cliente_nome","equipamento", "descricao_problema", "status", "data_criacao").where({id}).table('ordens_servico')
        return {validated: true, values:ordem[0]}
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

    async delete(id) {
        try {
          const ordens = await db.select("*").where({ id }).table("ordens_servico");
          if (ordens.length === 0) {
            return { sucesso: false, mensagem: "Ordem de Serviço não encontrada." };
          }
    
          const ordem = ordens[0];
    
          if (ordem.status !== "Aberto") {
            return { sucesso: false, mensagem: "Somente O.S. com status 'Aberto' podem ser canceladas." };
          }
    
          await db.where({ id }).del().table("ordens_servico");
          return { sucesso: true, mensagem: "Ordem de Serviço cancelada com sucesso!" };
    
        } catch (erro) {
          console.error("Erro ao cancelar O.S.:", erro);
          return { sucesso: false, mensagem: "Erro interno ao tentar cancelar a O.S." };
        }
      }

   

}   

module.exports = new OrdemServico()