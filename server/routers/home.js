const express = require('express')
const router = express.Router()
const ordemServicoServices = require('../services/OrdemServico')


router.get('/', async(req,res) =>{

    const response = await ordemServicoServices.findAll()
    const ordens = response.validated ? response.values : []

    res.render('home', {ordens})
})


router.post('/', async(req,res) =>{
   const form = req.body

  try{

    await ordemServicoServices.create(
        form?.cliente_nome,
        form?.equipamento,
        form?.descricao_problema,
        form?.status
    )

    res.redirect("/")


  } catch(err){
    console.log(err)
  }

 

})

router.delete('/:id', async (req, res) => {
  const id = req.params.id

  const resultado = await ordemServicoServices.delete(id);

  if (resultado.sucesso) {
  
    res.redirect("/")
  } else {
    res.status(400).json({ message: resultado.mensagem });
  }
});


module.exports = router